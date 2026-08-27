import React, { useState, useEffect } from 'react';
import { CreditCard, Search, ShieldCheck, CheckCircle2, ArrowDownLeft } from 'lucide-react';
import { orderService } from '../../services/orderService';
import { formatINR, formatDate, getPaymentStatusColor } from '../../utils/formatters';

export const AdminPayments = () => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const data = await orderService.getAllOrders();
        setOrders(data);
      } catch (e) {
        console.error(e);
      }
    };
    fetchPayments();
  }, []);

  const totalCaptured = orders.reduce((sum, o) => sum + o.total, 0);

  const filtered = orders.filter((o) =>
    o.paymentId?.toLowerCase().includes(search.toLowerCase()) ||
    o.id.toLowerCase().includes(search.toLowerCase()) ||
    o.customerName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            Razorpay Payment Gateway Logs
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Audit 256-bit encrypted transactions, webhook signatures, and settlement payouts
          </p>
        </div>

        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-2xl">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <div className="text-left">
            <div className="text-[10px] uppercase font-bold text-emerald-800">Total Settled</div>
            <div className="text-sm font-black text-emerald-900">{formatINR(totalCaptured)}</div>
          </div>
        </div>
      </div>

      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by Payment ID (pay_...) or Order Ref..."
          className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500 shadow-sm"
        />
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-gray-50 text-gray-400 uppercase tracking-wider font-bold border-b border-gray-100">
                <th className="py-3.5 px-4">Transaction ID</th>
                <th className="py-3.5 px-4">Order Ref</th>
                <th className="py-3.5 px-4">Customer Name</th>
                <th className="py-3.5 px-4">Payment Method</th>
                <th className="py-3.5 px-4">Amount Captured</th>
                <th className="py-3.5 px-4 text-right">Gateway Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/70 transition">
                  <td className="py-3.5 px-4 font-mono font-bold text-gray-900">
                    {order.paymentId || `pay_rzp_${order.id}`}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-gray-500">{order.id}</td>
                  <td className="py-3.5 px-4 font-bold text-gray-900">{order.customerName}</td>
                  <td className="py-3.5 px-4 font-semibold text-gray-700">{order.paymentMethod}</td>
                  <td className="py-3.5 px-4 font-black text-emerald-700">{formatINR(order.total)}</td>
                  <td className="py-3.5 px-4 text-right">
                    <span className={`px-2.5 py-0.5 rounded text-[11px] font-bold border ${getPaymentStatusColor(order.paymentStatus)}`}>
                      {order.paymentStatus}
                    </span>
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
