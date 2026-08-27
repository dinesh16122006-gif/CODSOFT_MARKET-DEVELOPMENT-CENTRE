import React from 'react';
import { formatINR, formatDate, getOrderStatusColor, getPaymentStatusColor } from '../../utils/formatters';
import { Printer, Download, MapPin, CreditCard, ShieldCheck } from 'lucide-react';

export const OrderReceipt = ({ order }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-100">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md uppercase tracking-wider">
              Order #{order.id}
            </span>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-md border ${getOrderStatusColor(order.orderStatus)}`}>
              {order.orderStatus}
            </span>
          </div>
          <p className="text-xs text-gray-400">Placed on {formatDate(order.createdAt)}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-semibold transition"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Receipt
          </button>
        </div>
      </div>

      {/* Items Summary Table */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
          Ordered Items ({order.items.length})
        </h4>
        <div className="divide-y divide-gray-100 border border-gray-100 rounded-2xl overflow-hidden">
          {order.items.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-gray-50/50">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 object-cover rounded-lg bg-white border border-gray-200 shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-gray-900 truncate">
                    {item.name}
                  </div>
                  <div className="text-xs text-gray-400">
                    Qty: {item.quantity} × {formatINR(item.price)}
                  </div>
                </div>
              </div>
              <div className="text-xs sm:text-sm font-extrabold text-gray-900 shrink-0 pl-3">
                {formatINR(item.price * item.quantity)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Address & Payment Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
          <div className="flex items-center gap-1.5 text-xs font-bold text-gray-900 mb-2">
            <MapPin className="w-4 h-4 text-emerald-600" />
            Shipping Address
          </div>
          <div className="text-xs text-gray-600 leading-relaxed">
            <div className="font-bold text-gray-900">{order.shippingAddress?.name || order.customerName}</div>
            <div>{order.shippingAddress?.street}</div>
            <div>{order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.zip}</div>
            <div className="text-gray-400 mt-1">Phone: {order.shippingAddress?.phone || order.customerPhone}</div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
          <div className="flex items-center gap-1.5 text-xs font-bold text-gray-900 mb-2">
            <CreditCard className="w-4 h-4 text-emerald-600" />
            Payment Information
          </div>
          <div className="text-xs text-gray-600 space-y-1">
            <div className="flex justify-between">
              <span>Method:</span>
              <span className="font-semibold text-gray-900">{order.paymentMethod}</span>
            </div>
            <div className="flex justify-between">
              <span>Transaction Ref:</span>
              <span className="font-mono text-gray-700">{order.paymentId}</span>
            </div>
            <div className="flex justify-between items-center pt-1">
              <span>Status:</span>
              <span className={`px-2 py-0.5 rounded text-[11px] font-bold border ${getPaymentStatusColor(order.paymentStatus)}`}>
                {order.paymentStatus}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Summary */}
      <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-2 text-xs">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>{formatINR(order.subtotal)}</span>
        </div>
        {order.discount > 0 && (
          <div className="flex justify-between text-emerald-700 font-medium">
            <span>Discount {order.couponCode ? `(${order.couponCode})` : ''}</span>
            <span>- {formatINR(order.discount)}</span>
          </div>
        )}
        <div className="flex justify-between text-gray-600">
          <span>Delivery Charges</span>
          <span>{order.deliveryCharge === 0 ? 'FREE' : formatINR(order.deliveryCharge)}</span>
        </div>
        <div className="flex justify-between text-sm sm:text-base font-extrabold text-gray-900 pt-2 border-t border-emerald-200/60">
          <span>Grand Total</span>
          <span className="text-emerald-700">{formatINR(order.total)}</span>
        </div>
      </div>
    </div>
  );
};
