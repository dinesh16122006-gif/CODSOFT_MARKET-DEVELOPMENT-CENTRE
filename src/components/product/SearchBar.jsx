import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ChevronDown, ArrowRight } from 'lucide-react';
import { productService } from '../../services/productService';
import { CATEGORIES } from '../../utils/seedData';
import { formatINR } from '../../utils/formatters';

export const SearchBar = ({ initialQuery = '', initialCategory = 'all' }) => {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const searchRef = useRef(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  // Click outside listener to dismiss suggestions
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fetch live suggestions on debounced input
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.trim().length >= 2) {
        try {
          const results = await productService.getProducts({
            search: query.trim(),
            category: selectedCategory !== 'all' ? selectedCategory : undefined,
          });
          setSuggestions(results.slice(0, 5));
          setIsOpen(true);
        } catch (err) {
          setSuggestions([]);
        }
      } else {
        setSuggestions([]);
        setIsOpen(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query, selectedCategory]);

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    setIsOpen(false);
    const params = new URLSearchParams();
    if (query.trim()) params.set('search', query.trim());
    if (selectedCategory && selectedCategory !== 'all') params.set('category', selectedCategory);
    navigate(`/products?${params.toString()}`);
  };

  const handleSelectProduct = (productId) => {
    setIsOpen(false);
    navigate(`/product/${productId}`);
  };

  return (
    <div ref={searchRef} className="relative w-full max-w-2xl">
      <form
        onSubmit={handleSubmit}
        className="flex items-center bg-gray-50 border border-gray-200 rounded-full focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:bg-white transition-all shadow-sm"
      >
        {/* Category Selector */}
        <div className="relative border-r border-gray-200 hidden sm:flex items-center">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="appearance-none bg-transparent pl-4 pr-7 py-2.5 text-xs font-semibold text-gray-700 focus:outline-none cursor-pointer"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2 pointer-events-none" />
        </div>

        {/* Input */}
        <div className="relative flex-1 flex items-center">
          <Search className="w-4 h-4 text-gray-400 ml-3.5 sm:ml-3 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => query.length >= 2 && setIsOpen(true)}
            placeholder="Search electronics, fashion, groceries, local products..."
            className="w-full bg-transparent pl-2.5 pr-8 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSuggestions([]);
              }}
              className="p-1 mr-2 text-gray-400 hover:text-gray-600 rounded-full"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-full font-semibold text-xs transition shadow-sm mr-1 hidden sm:block"
        >
          Search
        </button>
      </form>

      {/* Auto-suggestions Dropdown */}
      {isOpen && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-gray-100 shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="p-2 border-b border-gray-50 flex items-center justify-between text-xs text-gray-400 font-semibold px-3">
            <span>Matching Products</span>
            <span>{suggestions.length} items</span>
          </div>

          <div className="divide-y divide-gray-50 max-h-80 overflow-y-auto">
            {suggestions.map((item) => (
              <div
                key={item.id}
                onClick={() => handleSelectProduct(item.id)}
                className="flex items-center gap-3 p-3 hover:bg-emerald-50/50 cursor-pointer transition"
              >
                <img
                  src={item.images?.[0] || item.image}
                  alt={item.name}
                  className="w-10 h-10 object-cover rounded-lg bg-gray-50 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-gray-900 truncate">
                    {item.name}
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-gray-500">
                    <span className="text-emerald-600 font-medium">{item.category}</span>
                    <span>•</span>
                    <span>{formatINR(item.price)}</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </div>
            ))}
          </div>

          <div
            onClick={handleSubmit}
            className="p-3 bg-gray-50 hover:bg-emerald-50 text-center text-xs font-bold text-emerald-700 cursor-pointer border-t border-gray-100 transition"
          >
            View all results for "{query}" →
          </div>
        </div>
      )}
    </div>
  );
};
