import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, Search, Trash2, Star, Sparkles, ExternalLink } from 'lucide-react';
import { productService } from '../../services/productService';
import { useToast } from '../../context/ToastContext';
import { formatINR } from '../../utils/formatters';

export const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const { success, error } = useToast();

  const fetchProducts = async () => {
    try {
      const list = await productService.getProducts();
      setProducts(list);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleToggleFeature = async (prodId, currentFeatured) => {
    try {
      await productService.updateProduct(prodId, { isFeatured: !currentFeatured });
      success('Product feature status toggled.');
      fetchProducts();
    } catch (err) {
      error('Failed to update product.');
    }
  };

  const handleDelete = async (prodId) => {
    if (window.confirm('Are you sure you want to permanently delete this product?')) {
      try {
        await productService.deleteProduct(prodId);
        success('Product deleted.');
        fetchProducts();
      } catch (err) {
        error('Failed to delete product.');
      }
    }
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase()) ||
    p.sellerName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            Global Products Moderation ({products.length})
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Audit seller catalog listings, promote homepage featured items, and remove non-compliant goods
          </p>
        </div>
      </div>

      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products, categories, or seller names..."
          className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500 shadow-sm"
        />
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-gray-50 text-gray-400 uppercase tracking-wider font-bold border-b border-gray-100">
                <th className="py-3.5 px-4">Product Details</th>
                <th className="py-3.5 px-4">Merchant</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Price</th>
                <th className="py-3.5 px-4">Stock</th>
                <th className="py-3.5 px-4">Featured</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {filtered.map((prod) => (
                <tr key={prod.id} className="hover:bg-gray-50/70 transition">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={prod.images?.[0] || prod.image}
                        alt={prod.name}
                        className="w-10 h-10 object-cover rounded-xl bg-gray-100 border border-gray-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-bold text-gray-900 truncate max-w-xs">{prod.name}</div>
                        <div className="text-[10px] text-gray-400 font-mono">{prod.id}</div>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 font-semibold text-gray-800">{prod.sellerName}</td>
                  <td className="py-3.5 px-4 font-semibold text-emerald-700">{prod.category}</td>
                  <td className="py-3.5 px-4 font-black text-gray-900">{formatINR(prod.price)}</td>
                  <td className="py-3.5 px-4 font-bold text-gray-700">{prod.stock} units</td>

                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => handleToggleFeature(prod.id, prod.isFeatured)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                        prod.isFeatured
                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                          : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                      }`}
                    >
                      {prod.isFeatured ? '★ Featured' : '+ Feature'}
                    </button>
                  </td>

                  <td className="py-3.5 px-4 text-right space-x-2">
                    <Link
                      to={`/product/${prod.id}`}
                      target="_blank"
                      className="p-1.5 text-gray-400 hover:text-emerald-600 rounded-lg inline-block"
                      title="View product"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleDelete(prod.id)}
                      className="p-1.5 text-gray-400 hover:text-rose-600 rounded-lg inline-block"
                      title="Delete listing"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
