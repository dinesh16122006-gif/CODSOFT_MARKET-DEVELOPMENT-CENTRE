import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Truck, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Search, 
  Eye,
  Send
} from 'lucide-react';
import { orderService } from '../../services/orderService';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Modal } from '../../components/common/Modal';
import { formatINR, formatDate, getOrderStatusColor } from '../../utils/formatters';

export const SellerOrders = () => {
  const { user } = useAuth();
  const sellerId = user?.sellerId || 'seller-1';
  const { success, error } = useToast();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newStatus, setNewStatus] = useState('Shipped');
  const [statusNote, setStatusNote] = useState('');
  const [updating, setUpdating] = useState(false);

  const fetchOrders = async () => {
    try {
      const data = await orderService.getSellerOrders(sellerId);
      setOrders(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [sellerId]);

  const handleOpenStatusModal = (order) => {
    setSelectedOrder(order);
    setNewStatus(order.orderStatus === 'Order Placed' ? 'Processing' : order.orderStatus === 'Processing' ? 'Shipped' : 'Delivered');
    setStatusNote(`Updated at warehouse on ${new Date().toLocaleDateString('en-IN')}`);
    setIsModalOpen(true);
  };

  const handleSaveStatus = async (e) => {
    e.preventDefault();
    if (!selectedOrder) return;
    setUpdating(true);
    try {
      await orderService.updateOrderStatus(selectedOrder.id, newStatus, statusNote);
      success(`Order #${selectedOrder.id} status updated to ${newStatus}.`);
      setIsModalOpen(false);
      fetchOrders();
    } catch (err) {
      error('Failed to update status.');
    } finally {
      setUpdating(false);
    }
  };

  const filtered = orders.filter((o) =>
    o.id.toLowerCase().includes(search.toLowerCase()) ||
    o.customerName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Order Fulfillment & Dispatch ({orders.length})
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Process customer purchases, attach carrier tracking, and confirm doorstep deliveries
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by order reference or buyer name..."
          className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-teal-500 shadow-sm"
        />
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-400 uppercase tracking-wider font-bold border-b border-slate-100">
                <th className="py-3.5 px-4">Order ID & Date</th>
                <th className="py-3.5 px-4">Buyer & Shipping Address</th>
                <th className="py-3.5 px-4">Items</th>
                <th className="py-3.5 px-4">Payout Total</th>
                <th className="py-3.5 px-4">Current Status</th>
                <th className="py-3.5 px-4 text-right">Update Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50/60 transition">
                  <td className="py-3.5 px-4">
                    <div className="font-mono font-bold text-slate-900">{order.id}</div>
                    <div className="text-[11px] text-slate-400">{formatDate(order.createdAt)}</div>
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900">{order.customerName}</div>
                    <div className="text-[11px] text-slate-500 truncate max-w-xs">
                      {order.shippingAddress?.street}, {order.shippingAddress?.city}
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="font-bold text-slate-900">{order.items.length} items</span>
                  </td>

                  <td className="py-3.5 px-4 font-black text-slate-900">
                    {formatINR(order.total)}
                  </td>

                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold border ${getOrderStatusColor(order.orderStatus)}`}>
                      {order.orderStatus}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => handleOpenStatusModal(order)}
                      className="px-3.5 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-800 rounded-xl font-bold text-xs transition"
                    >
                      Update Fulfillment →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Update Status Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Update Fulfillment: ${selectedOrder?.id}`}
      >
        <form onSubmit={handleSaveStatus} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Select Fulfillment Milestone
            </label>
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs sm:text-sm font-bold text-slate-900 focus:outline-none focus:border-teal-500"
            >
              <option value="Processing">Processing (Packing at Warehouse)</option>
              <option value="Shipped">Shipped (Handed to Carrier)</option>
              <option value="Out for Delivery">Out for Delivery (Local Courier Transit)</option>
              <option value="Delivered">Delivered (Handoff Complete)</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Courier Tracking Note / AWB Number
            </label>
            <input
              type="text"
              value={statusNote}
              onChange={(e) => setStatusNote(e.target.value)}
              placeholder="e.g. Dispatched via BlueDart AWB #9812481"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-teal-500"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={updating}
              className="px-5 py-2 text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 rounded-xl shadow-sm"
            >
              {updating ? 'Saving...' : 'Confirm Status Update'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
