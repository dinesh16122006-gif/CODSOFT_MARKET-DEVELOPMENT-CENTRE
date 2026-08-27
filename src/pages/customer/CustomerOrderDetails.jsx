import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, PackageCheck, AlertCircle } from 'lucide-react';
import { orderService } from '../../services/orderService';
import { OrderTimeline } from '../../components/order/OrderTimeline';
import { OrderReceipt } from '../../components/order/OrderReceipt';

export const CustomerOrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const data = await orderService.getOrderById(id);
        setOrder(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="py-16 text-center text-gray-400">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-emerald-600 mx-auto mb-2" />
        <span className="text-xs">Loading order details...</span>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="bg-white rounded-3xl p-10 text-center border border-gray-100 shadow-sm space-y-4">
        <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
        <h3 className="text-lg font-bold text-gray-900">Order Not Found</h3>
        <Link to="/customer/orders" className="text-xs font-bold text-emerald-600 hover:underline">
          Return to My Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <Link
          to="/customer/orders"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-emerald-600 transition"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to All Orders</span>
        </Link>
      </div>

      {/* Visual Tracking Timeline */}
      <OrderTimeline timeline={order.timeline} currentStatus={order.orderStatus} />

      {/* Full Order Receipt & Item Breakdown */}
      <OrderReceipt order={order} />
    </div>
  );
};
