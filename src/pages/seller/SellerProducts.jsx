import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Search, Edit2, Trash2, Check, AlertTriangle, ExternalLink } from 'lucide-react';
import { productService } from '../../services/productService';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { formatINR } from '../../utils/formatters';

export const SellerProducts = () => {
  const { user } = useAuth();
  const sellerId = user?.sellerId || 'seller-1';
  const { success, error } = useToast();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editingStockId, setEditingStockId] = useState(null);
  const [stockValue, setStockValue] = useState(0);

  const fetchProducts = async () => {
    try {
      const data = await productService.getProducts({ sellerId });
      setProducts(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [sellerId]);

  const handleUpdateStock = async (prodId) => {
    try {
      await productService.updateProduct(prodId, { stock: Number(stockValue) });
      success('Inventory stock level updated.');
      setEditingStockId(null);
      fetchProducts();
    } catch (err) {
      error('Failed to update stock.');
    }
  };

  const handleDelete = async (prodId) => {
    if (window.confirm('Are you sure you want to remove this product from the marketplace?')) {
      try {
        await productService.deleteProduct(prodId);
        success('Product removed.');
        fetchProducts();
      } catch (err) {
        error('Failed to delete product.');
      }
    }
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Inventory & Products ({products.length})
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage your store's catalog, adjust real-time stock levels, and update prices
          </p>
        </div>

        <Link
          to="/seller/products/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-lg shadow-teal-600/20 transition"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Product</span>
        </Link>
      </div>

      {/* Search Filter */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products in inventory..."
          className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-teal-500 shadow-sm"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-400 uppercase tracking-wider font-bold border-b border-slate-100">
                <th className="py-3.5 px-4">Product</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Price</th>
                <th className="py-3.5 px-4">Stock Level</th>
                <th className="py-3.5 px-4">Rating</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((prod) => (
                <tr key={prod.id} className="hover:bg-slate-50/60 transition">
                  {/* Product Details */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={prod.images?.[0] || prod.image}
                        alt={prod.name}
                        className="w-12 h-12 object-cover rounded-xl bg-slate-100 border border-slate-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 truncate max-w-xs">{prod.name}</div>
                        <div className="text-[11px] text-slate-400">ID: {prod.id}</div>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 font-semibold text-slate-600">{prod.category}</td>
                  <td className="py-3.5 px-4 font-black text-slate-900">{formatINR(prod.price)}</td>

                  {/* Stock Inline Editor */}
                  <td className="py-3.5 px-4">
                    {editingStockId === prod.id ? (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          value={stockValue}
                          onChange={(e) => setStockValue(e.target.value)}
                          className="w-16 bg-white border border-teal-500 rounded-lg px-2 py-1 text-xs font-bold text-slate-900"
                        />
                        <button
                          onClick={() => handleUpdateStock(prod.id)}
                          className="p-1 bg-teal-600 text-white rounded-lg hover:bg-teal-700"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          setEditingStockId(prod.id);
                          setStockValue(prod.stock);
                        }}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold text-xs transition ${
                          prod.stock <= 15
                            ? 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100'
                            : 'bg-slate-100 text-slate-700 hover:bg-teal-50 hover:text-teal-700'
                        }`}
                        title="Click to edit stock"
                      >
                        {prod.stock <= 15 && <AlertTriangle className="w-3 h-3 text-amber-500" />}
                        <span>{prod.stock} units</span>
                      </button>
                    )}
                  </td>

                  <td className="py-3.5 px-4 font-bold text-slate-800">
                    ★ {prod.rating} <span className="text-slate-400 font-normal">({prod.numReviews})</span>
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right space-x-2">
                    <Link
                      to={`/product/${prod.id}`}
                      target="_blank"
                      className="p-1.5 text-slate-400 hover:text-teal-600 hover:bg-slate-100 rounded-lg inline-block transition"
                      title="View public product"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleDelete(prod.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                      title="Delete product"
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
