import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { formatINR } from '../../utils/formatters';
import { useCart } from '../../context/CartContext';

export const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 sm:p-5 bg-white rounded-2xl border border-gray-100 shadow-sm transition hover:border-gray-200">
      {/* Thumbnail & Title */}
      <div className="flex items-center gap-4 min-w-0 flex-1">
        <Link to={`/product/${item.productId}`} className="shrink-0">
          <img
            src={item.image}
            alt={item.name}
            className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl bg-gray-50 border border-gray-100"
          />
        </Link>

        <div className="min-w-0 flex-1">
          <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
            {item.category}
          </span>

          <Link
            to={`/product/${item.productId}`}
            className="block text-sm sm:text-base font-bold text-gray-900 hover:text-emerald-600 transition truncate mt-1"
          >
            {item.name}
          </Link>

          <div className="text-xs text-gray-400 mt-0.5">
            Sold by <span className="text-gray-600 font-medium">{item.sellerName || 'MDC Verified Seller'}</span>
          </div>

          <div className="flex items-baseline gap-2 mt-2 sm:hidden">
            <span className="text-base font-extrabold text-gray-900">
              {formatINR(item.price * item.quantity)}
            </span>
            {item.quantity > 1 && (
              <span className="text-xs text-gray-400">
                ({formatINR(item.price)} each)
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Quantity & Actions */}
      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
        {/* Stepper */}
        <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl p-1">
          <button
            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
            className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white text-gray-600 hover:text-gray-900 transition shadow-sm"
            title="Decrease quantity"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-10 text-center font-bold text-sm text-gray-900">
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
            className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white text-gray-600 hover:text-gray-900 transition shadow-sm"
            title="Increase quantity"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Total Price */}
        <div className="hidden sm:block text-right min-w-[100px]">
          <div className="text-lg font-extrabold text-gray-900">
            {formatINR(item.price * item.quantity)}
          </div>
          {item.quantity > 1 && (
            <div className="text-xs text-gray-400">
              {formatINR(item.price)} / unit
            </div>
          )}
        </div>

        {/* Remove Button */}
        <button
          onClick={() => removeFromCart(item.productId)}
          className="p-2 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition"
          title="Remove from cart"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
