import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, PackageCheck, ChevronRight, ShoppingBag, Eye } from 'lucide-react';
import { orderService } from '../../services/orderService';
import { useAuth } from '../../context/AuthContext';
import { formatINR, formatDate, getOrderStatusColor, getPaymentStatusColor } from '../../utils/formatters';

export const MyOrders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    const fetchOrders = async () => {
      if (user?.id) {
        try {
          const data = await orderService.getUserOrders(user.id);
          setOrders(data);
        } catch (e) {
          console.error(e);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchOrders();
  }, [user?.id]);

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.items.some((i) => i.name.toLowerCase().includes(search.toLowerCase()));

    const matchesStatus =
      statusFilter === 'all' ||
      o.orderStatus.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
            My Orders & Tracking
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Monitor real-time fulfillment timelines for your purchases
          </p>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Order ID (e.g. MDC-ORD-98214) or item name..."
            className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500 shadow-sm"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {['all', 'Order Placed', 'Processing', 'Shipped', 'Delivered'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition shadow-sm ${
                statusFilter === status
                  ? 'bg-emerald-600 text-white shadow-emerald-600/20'
                  : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {status === 'all' ? 'All Orders' : status}
            </button>
          ))}
        </div>
      </div>

      {/* Orders List */}
      {loading ? (
        <div className="py-12 text-center text-gray-400">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-emerald-600 mx-auto mb-2" />
          <span className="text-xs">Loading orders...</span>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm space-y-4">
          <div className="w-16 h-16 bg-gray-50 text-gray-400 rounded-2xl flex items-center justify-center mx-auto">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-gray-900">No Orders Found</h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            {orders.length === 0
              ? 'You have not placed any orders yet.'
              : 'No orders match your search criteria.'}
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold"
          >
            <span>Start Shopping</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:border-emerald-200 transition space-y-4"
            >
              {/* Order Meta Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-100 gap-2">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-extrabold text-gray-900 bg-gray-100 px-2.5 py-1 rounded-md">
                    {order.id}
                  </span>
                  <span className="text-xs text-gray-400">
                    {formatDate(order.createdAt)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold border ${getOrderStatusColor(order.orderStatus)}`}>
                    {order.orderStatus}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold border ${getPaymentStatusColor(order.paymentStatus)}`}>
                    {order.paymentStatus}
                  </span>
                </div>
              </div>

              {/* Items Preview */}
              <div className="space-y-2">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded-xl bg-gray-50 border border-gray-100 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-gray-900 truncate">
                          {item.name}
                        </div>
                        <div className="text-[11px] text-gray-400">
                          Qty: {item.quantity} × {formatINR(item.price)}
                        </div>
                      </div>
                    </div>
                    <div className="text-xs font-extrabold text-gray-900 shrink-0">
                      {formatINR(item.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer / Actions */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-400">Order Total: </span>
                  <span className="text-sm font-black text-emerald-700">{formatINR(order.total)}</span>
                </div>

                <Link
                  to={`/customer/orders/${order.id}`}
                  className="flex items-center gap-1.5 px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-xl text-xs font-bold transition"
                >
                  <PackageCheck className="w-4 h-4" />
                  <span>View Details & Tracking</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
