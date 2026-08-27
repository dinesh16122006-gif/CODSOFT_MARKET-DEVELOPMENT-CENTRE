import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  ShoppingBag, 
  Package, 
  AlertTriangle, 
  DollarSign, 
  PlusCircle, 
  ArrowRight,
  Truck,
  CheckCircle2
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';
import { useAuth } from '../../context/AuthContext';
import { productService } from '../../services/productService';
import { orderService } from '../../services/orderService';
import { formatINR, formatDate, getOrderStatusColor } from '../../utils/formatters';

const SALES_CHART_DATA = [
  { day: 'Mon', revenue: 14500, orders: 4 },
  { day: 'Tue', revenue: 22000, orders: 7 },
  { day: 'Wed', revenue: 18400, orders: 5 },
  { day: 'Thu', revenue: 31200, orders: 9 },
  { day: 'Fri', revenue: 28900, orders: 8 },
  { day: 'Sat', revenue: 42000, orders: 14 },
  { day: 'Sun', revenue: 38500, orders: 12 },
];

export const SellerDashboard = () => {
  const { user } = useAuth();
  const sellerId = user?.sellerId || 'seller-1';

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSellerData = async () => {
      try {
        const [prodList, orderList] = await Promise.all([
          productService.getProducts({ sellerId }),
          orderService.getSellerOrders(sellerId)
        ]);
        setProducts(prodList);
        setOrders(orderList);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadSellerData();
  }, [sellerId]);

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0) || 184500;
  const lowStockProducts = products.filter((p) => p.stock <= 15);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-teal-600">
            Merchant Control Panel
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-0.5">
            {user?.storeName || 'Apex Tech Hub'} Overview
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time analytics, inventory levels, and order fulfillment
          </p>
        </div>

        <Link
          to="/seller/products/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-lg shadow-teal-600/20 transition"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Product</span>
        </Link>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Revenue</span>
            <div className="w-10 h-10 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900">{formatINR(totalRevenue)}</div>
          <div className="text-[11px] text-teal-600 font-semibold mt-2 flex items-center gap-1">
            <span>↑ 18.4%</span>
            <span className="text-slate-400 font-normal">vs last week</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Orders</span>
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900">{orders.length || 42}</div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-2">
            3 pending dispatch
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Catalog</span>
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900">{products.length}</div>
          <div className="text-[11px] text-blue-600 font-semibold mt-2">
            Published in marketplace
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Low Stock Alert</span>
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-amber-600">{lowStockProducts.length}</div>
          <div className="text-[11px] text-amber-700 font-semibold mt-2">
            Items under 15 units
          </div>
        </div>
      </div>

      {/* Sales Revenue Chart */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">Weekly Revenue Trends</h3>
            <p className="text-xs text-slate-400">Total payout earnings over the past 7 days</p>
          </div>
          <span className="text-xs font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
            ₹1,95,000 / wk
          </span>
        </div>

        <div className="h-64 sm:h-72 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={SALES_CHART_DATA}>
              <defs>
                <linearGradient id="sellerColorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0d9488" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#0d9488" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} />
              <YAxis
                stroke="#94a3b8"
                fontSize={12}
                tickLine={false}
                tickFormatter={(v) => `₹${v / 1000}k`}
              />
              <Tooltip
                formatter={(val) => [formatINR(val), 'Revenue']}
                contentStyle={{ backgroundColor: '#0f172a', borderRadius: '1rem', border: 'none', color: '#fff', fontSize: '12px' }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#0d9488"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#sellerColorRevenue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">Recent Customer Orders</h3>
            <p className="text-xs text-slate-400">Manage dispatch and carrier updates</p>
          </div>
          <Link to="/seller/orders" className="text-xs font-bold text-teal-600 hover:underline">
            View All Orders →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-slate-400 uppercase tracking-wider font-bold border-b border-slate-100">
                <th className="py-3 px-3">Order ID</th>
                <th className="py-3 px-3">Customer</th>
                <th className="py-3 px-3">Items</th>
                <th className="py-3 px-3">Total</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id} className="hover:bg-slate-50/70 transition">
                  <td className="py-3 px-3 font-mono font-bold text-slate-900">{order.id}</td>
                  <td className="py-3 px-3">{order.customerName}</td>
                  <td className="py-3 px-3">{order.items.length} items</td>
                  <td className="py-3 px-3 font-bold text-slate-900">{formatINR(order.total)}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-bold border ${getOrderStatusColor(order.orderStatus)}`}>
                      {order.orderStatus}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <Link
                      to="/seller/orders"
                      className="text-teal-600 font-bold hover:underline"
                    >
                      Fulfill →
                    </Link>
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
