import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Eye, CheckCircle2, ChevronRight } from 'lucide-react';
import { orderService } from '../../services/orderService';
import { Modal } from '../../components/common/Modal';
import { OrderReceipt } from '../../components/order/OrderReceipt';
import { formatINR, formatDate, getOrderStatusColor, getPaymentStatusColor } from '../../utils/formatters';

export const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchOrders = async () => {
    try {
      const list = await orderService.getAllOrders();
      setOrders(list);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleInspect = (order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const filtered = orders.filter((o) =>
    o.id.toLowerCase().includes(search.toLowerCase()) ||
    o.customerName.toLowerCase().includes(search.toLowerCase()) ||
    o.customerEmail?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            Master Orders Ledger ({orders.length})
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Audit transactions, multi-item line dispatches, and customer payment statuses
          </p>
        </div>
      </div>

      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by Order ID or Buyer Name..."
          className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500 shadow-sm"
        />
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-gray-50 text-gray-400 uppercase tracking-wider font-bold border-b border-gray-100">
                <th className="py-3.5 px-4">Order ID & Date</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Items Count</th>
                <th className="py-3.5 px-4">Grand Total</th>
                <th className="py-3.5 px-4">Payment</th>
                <th className="py-3.5 px-4">Fulfillment</th>
                <th className="py-3.5 px-4 text-right">Audit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/70 transition">
                  <td className="py-3.5 px-4">
                    <div className="font-mono font-bold text-gray-900">{order.id}</div>
                    <div className="text-[10px] text-gray-400">{formatDate(order.createdAt)}</div>
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="font-bold text-gray-900">{order.customerName}</div>
                    <div className="text-[11px] text-gray-500">{order.customerEmail}</div>
                  </td>

                  <td className="py-3.5 px-4 font-bold text-gray-800">
                    {order.items.length} items
                  </td>

                  <td className="py-3.5 px-4 font-black text-gray-900">
                    {formatINR(order.total)}
                  </td>

                  <td className="py-3.5 px-4">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-bold border ${getPaymentStatusColor(order.paymentStatus)}`}>
                      {order.paymentStatus}
                    </span>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-bold border ${getOrderStatusColor(order.orderStatus)}`}>
                      {order.orderStatus}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => handleInspect(order)}
                      className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-xl font-bold text-xs transition"
                    >
                      Audit Invoice →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Audit Order: ${selectedOrder?.id}`}
        maxWidth="max-w-2xl"
      >
        {selectedOrder && <OrderReceipt order={selectedOrder} />}
      </Modal>
    </div>
  );
};
