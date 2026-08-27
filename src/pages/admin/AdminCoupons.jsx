import React, { useState, useEffect } from 'react';
import { Tag, Plus, Trash2, CheckCircle2, Sparkles } from 'lucide-react';
import { getStoredItem, setStoredItem, STORAGE_KEYS } from '../../utils/storage';
import { COUPONS } from '../../utils/seedData';
import { Modal } from '../../components/common/Modal';
import { useToast } from '../../context/ToastContext';
import { formatINR } from '../../utils/formatters';

export const AdminCoupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { success, error } = useToast();

  const [formData, setFormData] = useState({
    code: '',
    discountType: 'percentage',
    discountValue: 10,
    minOrderAmount: 500,
    maxDiscount: 1000,
    description: '',
    expiryDate: '2026-12-31'
  });

  const fetchCoupons = () => {
    const list = getStoredItem(STORAGE_KEYS.COUPONS, COUPONS);
    setCoupons(list);
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const handleAddCoupon = (e) => {
    e.preventDefault();
    if (!formData.code.trim()) return;

    const newCoupon = {
      ...formData,
      code: formData.code.trim().toUpperCase(),
      discountValue: Number(formData.discountValue),
      minOrderAmount: Number(formData.minOrderAmount),
      maxDiscount: Number(formData.maxDiscount || 0),
    };

    const updated = [newCoupon, ...coupons];
    setCoupons(updated);
    setStoredItem(STORAGE_KEYS.COUPONS, updated);
    success(`Coupon ${newCoupon.code} created!`);
    setIsModalOpen(false);
    setFormData({
      code: '',
      discountType: 'percentage',
      discountValue: 10,
      minOrderAmount: 500,
      maxDiscount: 1000,
      description: '',
      expiryDate: '2026-12-31'
    });
  };

  const handleDeleteCoupon = (code) => {
    const updated = coupons.filter(c => c.code !== code);
    setCoupons(updated);
    setStoredItem(STORAGE_KEYS.COUPONS, updated);
    success('Coupon removed.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            Promotional Coupons & Vouchers ({coupons.length})
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Configure platform discount vouchers, percentage off deals, and minimum basket rules
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Coupon</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {coupons.map((coupon) => (
          <div
            key={coupon.code}
            className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm relative flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-xl border border-emerald-200">
                  {coupon.code}
                </span>
                <span className="text-xs font-extrabold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-lg">
                  {coupon.discountType === 'percentage' ? `${coupon.discountValue}% OFF` : `₹${coupon.discountValue} FLAT`}
                </span>
              </div>

              <p className="text-xs text-gray-600 leading-relaxed mb-4">
                {coupon.description || `Get discount on orders above ${formatINR(coupon.minOrderAmount)}`}
              </p>

              <div className="space-y-1 text-xs text-gray-500">
                <div className="flex justify-between">
                  <span>Min Basket Value:</span>
                  <span className="font-bold text-gray-900">{formatINR(coupon.minOrderAmount)}</span>
                </div>
                {coupon.maxDiscount > 0 && (
                  <div className="flex justify-between">
                    <span>Max Discount Cap:</span>
                    <span className="font-bold text-gray-900">{formatINR(coupon.maxDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Valid Until:</span>
                  <span className="font-bold text-gray-900">{coupon.expiryDate}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => handleDeleteCoupon(coupon.code)}
                className="p-1 text-gray-400 hover:text-rose-600 transition"
                title="Delete coupon"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create Promotional Coupon"
      >
        <form onSubmit={handleAddCoupon} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Coupon Code (Uppercase)</label>
            <input
              type="text"
              required
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
              placeholder="e.g. FESTIVE30"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs uppercase font-extrabold text-gray-900 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Discount Type</label>
              <select
                value={formData.discountType}
                onChange={(e) => setFormData({ ...formData, discountType: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs text-gray-900 font-bold focus:outline-none focus:border-emerald-500"
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount (₹)</option>
                <option value="shipping">Free Shipping</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Discount Value</label>
              <input
                type="number"
                required
                value={formData.discountValue}
                onChange={(e) => setFormData({ ...formData, discountValue: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Min Order Amount (₹)</label>
              <input
                type="number"
                value={formData.minOrderAmount}
                onChange={(e) => setFormData({ ...formData, minOrderAmount: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Max Cap (₹)</label>
              <input
                type="number"
                value={formData.maxDiscount}
                onChange={(e) => setFormData({ ...formData, maxDiscount: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Promo Description</label>
            <input
              type="text"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="10% discount on all orders above ₹500"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-100 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-sm"
            >
              Save Coupon
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
