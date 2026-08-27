import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { CheckCircle2, PackageCheck, ShoppingBag, ArrowRight, Truck, MapPin, CreditCard } from 'lucide-react';
import { orderService } from '../../services/orderService';
import { formatINR, formatDate } from '../../utils/formatters';

export const OrderSuccess = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fire festive celebratory confetti on mount
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#14b8a6', '#f59e0b', '#3b82f6']
      });
    } catch (e) {
      // Confetti fallback
    }

    const loadOrder = async () => {
      try {
        const data = await orderService.getOrderById(id);
        setOrder(data);
      } catch (err) {
        console.error('Error finding order:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) loadOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-600" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Top Celebration Card */}
      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-xl text-center space-y-6">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20 animate-bounce">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
            Payment Confirmed • Razorpay Verified
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900">
            Thank You for Your Order!
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
            Your order has been received and sent to verified sellers for rapid packing and fulfillment.
          </p>
        </div>

        {/* Order Details Card */}
        {order && (
          <div className="bg-gray-50 rounded-2xl p-6 text-left space-y-4 border border-gray-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-200 gap-2">
              <div>
                <div className="text-xs text-gray-400">Order Reference</div>
                <div className="text-sm font-extrabold text-gray-900 font-mono">{order.id}</div>
              </div>
              <div className="sm:text-right">
                <div className="text-xs text-gray-400">Total Paid</div>
                <div className="text-base font-black text-emerald-700">{formatINR(order.total)}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <div className="text-gray-400 font-semibold flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                  Delivery To:
                </div>
                <div className="font-bold text-gray-900">{order.customerName}</div>
                <div className="text-gray-600 leading-tight">
                  {order.shippingAddress?.street}, {order.shippingAddress?.city} - {order.shippingAddress?.zip}
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-gray-400 font-semibold flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-teal-600" />
                  Estimated Delivery:
                </div>
                <div className="font-bold text-gray-900">Within 3-5 Business Days</div>
                <div className="text-gray-600">Standard Express Carrier</div>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          {order && (
            <Link
              to={`/customer/orders/${order.id}`}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-lg shadow-emerald-600/20 transition"
            >
              <PackageCheck className="w-4 h-4" />
              <span>Track Live Order Status</span>
            </Link>
          )}

          <Link
            to="/products"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs sm:text-sm rounded-xl transition"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
