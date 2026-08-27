import React, { useState } from 'react';
import { Tag, Check, X, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const CouponBox = () => {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const { appliedCoupon, applyCoupon, removeCoupon } = useCart();

  const handleApply = async (e) => {
    if (e) e.preventDefault();
    if (!code.trim()) return;
    setLoading(true);
    try {
      await applyCoupon(code.trim());
      setCode('');
    } catch (err) {
      // Toast already fired
    } finally {
      setLoading(false);
    }
  };

  const handleQuickApply = async (couponCode) => {
    setLoading(true);
    try {
      await applyCoupon(couponCode);
    } catch (err) {
      // Handled
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <Tag className="w-4 h-4 text-emerald-600" />
        <h4 className="text-sm font-bold text-gray-900">Apply Promo / Coupon Code</h4>
      </div>

      {appliedCoupon ? (
        <div className="flex items-center justify-between p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
              <Check className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wide">
                {appliedCoupon.code} Applied
              </div>
              <div className="text-xs text-emerald-700">
                You saved ₹{appliedCoupon.discountAmount}!
              </div>
            </div>
          </div>
          <button
            onClick={removeCoupon}
            className="p-1 text-emerald-700 hover:text-rose-600 hover:bg-emerald-100 rounded-lg transition"
            title="Remove coupon"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleApply} className="flex gap-2 mb-3">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="Enter coupon code"
            className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-900 placeholder:text-gray-400 placeholder:normal-case placeholder:font-normal focus:outline-none focus:border-emerald-500 focus:bg-white"
          />
          <button
            type="submit"
            disabled={!code.trim() || loading}
            className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white px-4 sm:px-5 py-2.5 rounded-xl font-bold text-xs transition shadow-sm"
          >
            {loading ? '...' : 'Apply'}
          </button>
        </form>
      )}

      {/* Available Coupon Chips */}
      {!appliedCoupon && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-500" />
            Available Offers
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { code: 'MDC10', desc: '10% OFF' },
              { code: 'WELCOME500', desc: '₹500 OFF' },
              { code: 'FREESHIP', desc: 'Free Delivery' },
            ].map((c) => (
              <button
                key={c.code}
                type="button"
                onClick={() => handleQuickApply(c.code)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-dashed border-emerald-300 bg-emerald-50/50 hover:bg-emerald-100/70 text-emerald-800 text-xs font-bold transition"
              >
                <span>{c.code}</span>
                <span className="text-[10px] bg-emerald-200/80 px-1 py-0.2 rounded font-medium">
                  {c.desc}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
