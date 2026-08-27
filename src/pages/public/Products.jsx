import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  SlidersHorizontal, 
  Grid, 
  List, 
  X, 
  Star, 
  Check, 
  ArrowUpDown, 
  RotateCcw,
  Search
} from 'lucide-react';
import { productService } from '../../services/productService';
import { CATEGORIES } from '../../utils/seedData';
import { ProductGrid } from '../../components/product/ProductGrid';
import { Pagination } from '../../components/common/Pagination';
import { formatINR } from '../../utils/formatters';

const ITEMS_PER_PAGE = 8;

export const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filters state from URL query or defaults
  const categoryParam = searchParams.get('category') || 'all';
  const searchParam = searchParams.get('search') || '';
  const sortParam = searchParams.get('sort') || 'featured';
  const minPriceParam = searchParams.get('minPrice') || '';
  const maxPriceParam = searchParams.get('maxPrice') || '';
  const ratingParam = searchParams.get('rating') || '';
  const inStockParam = searchParams.get('inStock') === 'true';
  const pageParam = parseInt(searchParams.get('page') || '1', 10);

  // Local filter states
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [searchQuery, setSearchQuery] = useState(searchParam);
  const [minPrice, setMinPrice] = useState(minPriceParam);
  const [maxPrice, setMaxPrice] = useState(maxPriceParam);
  const [minRating, setMinRating] = useState(ratingParam);
  const [inStockOnly, setInStockOnly] = useState(inStockParam);
  const [sortBy, setSortBy] = useState(sortParam);
  const [currentPage, setCurrentPage] = useState(pageParam);

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
    setSearchQuery(searchParams.get('search') || '');
    setMinPrice(searchParams.get('minPrice') || '');
    setMaxPrice(searchParams.get('maxPrice') || '');
    setMinRating(searchParams.get('rating') || '');
    setInStockOnly(searchParams.get('inStock') === 'true');
    setSortBy(searchParams.get('sort') || 'featured');
    setCurrentPage(parseInt(searchParams.get('page') || '1', 10));
  }, [searchParams]);

  useEffect(() => {
    const fetchFiltered = async () => {
      setLoading(true);
      try {
        const results = await productService.getProducts({
          category: selectedCategory,
          search: searchQuery,
          minPrice: minPrice ? Number(minPrice) : undefined,
          maxPrice: maxPrice ? Number(maxPrice) : undefined,
          rating: minRating ? Number(minRating) : undefined,
          inStock: inStockOnly,
          sort: sortBy,
        });
        setProducts(results);
      } catch (err) {
        console.error('Error loading products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFiltered();
  }, [selectedCategory, searchQuery, minPrice, maxPrice, minRating, inStockOnly, sortBy]);

  const updateURL = (newFilters) => {
    const params = new URLSearchParams();
    if (newFilters.category && newFilters.category !== 'all') params.set('category', newFilters.category);
    if (newFilters.search) params.set('search', newFilters.search);
    if (newFilters.minPrice) params.set('minPrice', newFilters.minPrice);
    if (newFilters.maxPrice) params.set('maxPrice', newFilters.maxPrice);
    if (newFilters.rating) params.set('rating', newFilters.rating);
    if (newFilters.inStock) params.set('inStock', 'true');
    if (newFilters.sort && newFilters.sort !== 'featured') params.set('sort', newFilters.sort);
    params.set('page', '1'); // Reset to page 1 on filter update
    setSearchParams(params);
    setCurrentPage(1);
  };

  const handleCategoryClick = (catName) => {
    const newCat = selectedCategory === catName ? 'all' : catName;
    setSelectedCategory(newCat);
    updateURL({
      category: newCat,
      search: searchQuery,
      minPrice,
      maxPrice,
      rating: minRating,
      inStock: inStockOnly,
      sort: sortBy,
    });
  };

  const handlePriceApply = () => {
    updateURL({
      category: selectedCategory,
      search: searchQuery,
      minPrice,
      maxPrice,
      rating: minRating,
      inStock: inStockOnly,
      sort: sortBy,
    });
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setMinPrice('');
    setMaxPrice('');
    setMinRating('');
    setInStockOnly(false);
    setSortBy('featured');
    setCurrentPage(1);
    setSearchParams({});
  };

  // Pagination slicing
  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
  const paginatedProducts = products.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const hasActiveFilters = 
    selectedCategory !== 'all' || 
    Boolean(searchQuery) || 
    Boolean(minPrice) || 
    Boolean(maxPrice) || 
    Boolean(minRating) || 
    inStockOnly;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-200 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            {selectedCategory !== 'all' ? selectedCategory : 'All Marketplace Products'}
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Showing <strong className="text-gray-900">{products.length}</strong> items across verified merchants
          </p>
        </div>

        {/* View Mode & Sorting */}
        <div className="flex items-center gap-3">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-700 shadow-sm"
          >
            <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
            <span>Filters {hasActiveFilters ? '●' : ''}</span>
          </button>

          {/* Sort Dropdown */}
          <div className="relative flex items-center bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold text-gray-700 shadow-sm">
            <ArrowUpDown className="w-3.5 h-3.5 text-gray-400 mr-2" />
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                updateURL({
                  category: selectedCategory,
                  search: searchQuery,
                  minPrice,
                  maxPrice,
                  rating: minRating,
                  inStock: inStockOnly,
                  sort: e.target.value,
                });
              }}
              className="bg-transparent focus:outline-none cursor-pointer pr-4"
            >
              <option value="featured">Featured Deals</option>
              <option value="newest">New Arrivals</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>

          {/* Grid / List View Toggle */}
          <div className="hidden sm:flex items-center bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition ${
                viewMode === 'grid' ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-500 hover:text-gray-800'
              }`}
              title="Grid view"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition ${
                viewMode === 'list' ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-500 hover:text-gray-800'
              }`}
              title="List view"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Layout: Filters Sidebar + Products Grid */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar (Desktop & Mobile Drawer) */}
        <aside
          className={`lg:w-64 shrink-0 space-y-6 ${
            showMobileFilters ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-6">
            {/* Header & Reset */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div className="flex items-center gap-2 text-sm font-extrabold text-gray-900">
                <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
                <span>Filters</span>
              </div>
              {hasActiveFilters && (
                <button
                  onClick={handleResetFilters}
                  className="flex items-center gap-1 text-xs text-rose-600 font-bold hover:underline"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                Categories
              </h4>
              <div className="space-y-1.5">
                <button
                  onClick={() => handleCategoryClick('all')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition ${
                    selectedCategory === 'all'
                      ? 'bg-emerald-50 text-emerald-800 font-bold'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <span>All Categories</span>
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryClick(cat.name)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition ${
                      selectedCategory.toLowerCase() === cat.name.toLowerCase()
                        ? 'bg-emerald-50 text-emerald-800 font-bold'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.2 rounded">
                      {cat.itemCount}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range Filter */}
            <div className="pt-4 border-t border-gray-100">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                Price Range (₹)
              </h4>
              <div className="grid grid-cols-2 gap-2 mb-3">
                <input
                  type="number"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-900 focus:outline-none focus:border-emerald-500"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-900 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <button
                onClick={handlePriceApply}
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition shadow-sm"
              >
                Apply Price
              </button>
            </div>

            {/* Customer Rating Filter */}
            <div className="pt-4 border-t border-gray-100">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                Rating
              </h4>
              <div className="space-y-2">
                {[4, 3, 2].map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      const newR = minRating === String(r) ? '' : String(r);
                      setMinRating(newR);
                      updateURL({
                        category: selectedCategory,
                        search: searchQuery,
                        minPrice,
                        maxPrice,
                        rating: newR,
                        inStock: inStockOnly,
                        sort: sortBy,
                      });
                    }}
                    className={`w-full flex items-center justify-between p-2 rounded-xl text-xs transition ${
                      minRating === String(r)
                        ? 'bg-amber-50 text-amber-900 font-bold border border-amber-200'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span>{r} Stars & Above</span>
                    </div>
                    {minRating === String(r) && <Check className="w-3.5 h-3.5 text-amber-600" />}
                  </button>
                ))}
              </div>
            </div>

            {/* In-Stock Filter */}
            <div className="pt-4 border-t border-gray-100">
              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => {
                    setInStockOnly(e.target.checked);
                    updateURL({
                      category: selectedCategory,
                      search: searchQuery,
                      minPrice,
                      maxPrice,
                      rating: minRating,
                      inStock: e.target.checked,
                      sort: sortBy,
                    });
                  }}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-gray-300"
                />
                <span className="text-xs font-bold text-gray-800">In-Stock Only</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Products Grid & Results */}
        <div className="flex-1 min-w-0">
          {/* Active filter badges */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 mb-6 p-3 bg-emerald-50/50 rounded-2xl border border-emerald-100">
              <span className="text-xs font-bold text-emerald-800">Active Filters:</span>
              {selectedCategory !== 'all' && (
                <span className="inline-flex items-center gap-1 text-xs bg-white text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-full font-medium shadow-sm">
                  {selectedCategory}
                  <X
                    className="w-3 h-3 cursor-pointer hover:text-rose-500"
                    onClick={() => handleCategoryClick('all')}
                  />
                </span>
              )}
              {searchQuery && (
                <span className="inline-flex items-center gap-1 text-xs bg-white text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-full font-medium shadow-sm">
                  Search: "{searchQuery}"
                  <X
                    className="w-3 h-3 cursor-pointer hover:text-rose-500"
                    onClick={() => {
                      setSearchQuery('');
                      updateURL({
                        category: selectedCategory,
                        search: '',
                        minPrice,
                        maxPrice,
                        rating: minRating,
                        inStock: inStockOnly,
                        sort: sortBy,
                      });
                    }}
                  />
                </span>
              )}
              {(minPrice || maxPrice) && (
                <span className="inline-flex items-center gap-1 text-xs bg-white text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-full font-medium shadow-sm">
                  Price: ₹{minPrice || '0'} - ₹{maxPrice || '∞'}
                  <X
                    className="w-3 h-3 cursor-pointer hover:text-rose-500"
                    onClick={() => {
                      setMinPrice('');
                      setMaxPrice('');
                      updateURL({
                        category: selectedCategory,
                        search: searchQuery,
                        minPrice: '',
                        maxPrice: '',
                        rating: minRating,
                        inStock: inStockOnly,
                        sort: sortBy,
                      });
                    }}
                  />
                </span>
              )}
              {minRating && (
                <span className="inline-flex items-center gap-1 text-xs bg-white text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-full font-medium shadow-sm">
                  {minRating}★ & above
                  <X
                    className="w-3 h-3 cursor-pointer hover:text-rose-500"
                    onClick={() => {
                      setMinRating('');
                      updateURL({
                        category: selectedCategory,
                        search: searchQuery,
                        minPrice,
                        maxPrice,
                        rating: '',
                        inStock: inStockOnly,
                        sort: sortBy,
                      });
                    }}
                  />
                </span>
              )}
            </div>
          )}

          {/* Grid View */}
          <ProductGrid
            products={paginatedProducts}
            loading={loading}
            viewMode={viewMode}
            onResetFilters={handleResetFilters}
          />

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </div>
      </div>
    </div>
  );
};
