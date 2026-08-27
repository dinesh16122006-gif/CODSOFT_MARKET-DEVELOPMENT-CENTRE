import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Users, 
  Store, 
  ShoppingBag, 
  CreditCard, 
  ShieldCheck, 
  ArrowUpRight,
  Sparkles,
  Package
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { productService } from '../../services/productService';
import { orderService } from '../../services/orderService';
import { formatINR, formatDate, getOrderStatusColor } from '../../utils/formatters';
import { CATEGORIES } from '../../utils/seedData';

const MONTHLY_SALES_DATA = [
  { month: 'Mar', revenue: 1450000, orders: 340 },
  { month: 'Apr', revenue: 1820000, orders: 420 },
  { month: 'May', revenue: 2100000, orders: 510 },
  { month: 'Jun', revenue: 1950000, orders: 480 },
  { month: 'Jul', revenue: 2650000, orders: 620 },
  { month: 'Aug', revenue: 3180000, orders: 740 },
];

const CATEGORY_DISTRIBUTION = [
  { name: 'Electronics', value: 38, color: '#10b981' },
  { name: 'Fashion', value: 22, color: '#14b8a6' },
  { name: 'Grocery & Organic', value: 18, color: '#f59e0b' },
  { name: 'Home & Living', value: 14, color: '#6366f1' },
  { name: 'Others', value: 8, color: '#8b5cf6' },
];

export const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const [prodData, orderData] = await Promise.all([
          productService.getProducts(),
          orderService.getAllOrders(),
        ]);
        setProducts(prodData);
        setOrders(orderData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAdminData();
  }, []);

  const totalGMV = 3180000;
  const bestSellers = products.slice(0, 4);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
            Platform Master Console
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mt-0.5">
            MDC Marketplace Intelligence
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Global metrics, multi-vendor revenues, and order ledger analytics
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/admin/orders"
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition shadow-md shadow-emerald-600/20"
          >
            Audit Orders Ledger
          </Link>
        </div>
      </div>

      {/* Metric KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Gross Platform GMV</span>
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-gray-900">{formatINR(totalGMV)}</div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-2 flex items-center gap-1">
            <span>↑ 24.2%</span>
            <span className="text-gray-400 font-normal">monthly growth</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Orders</span>
            <div className="w-10 h-10 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-gray-900">740</div>
          <div className="text-[11px] text-teal-600 font-semibold mt-2">
            99.2% fulfillment success
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Verified Merchants</span>
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Store className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-gray-900">5</div>
          <div className="text-[11px] text-blue-600 font-semibold mt-2">
            100% KYC verified
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Active Catalog</span>
            <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-gray-900">{products.length}</div>
          <div className="text-[11px] text-purple-600 font-semibold mt-2">
            Across 9 categories
          </div>
        </div>
      </div>

      {/* Visual Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Monthly Revenue Area Chart */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-gray-900">Monthly Marketplace Revenue</h3>
              <p className="text-xs text-gray-400">Total gross merchandise volume processed via Razorpay</p>
            </div>
          </div>

          <div className="h-64 sm:h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_SALES_DATA}>
                <defs>
                  <linearGradient id="adminColorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={12}
                  tickLine={false}
                  tickFormatter={(v) => `₹${v / 100000}L`}
                />
                <Tooltip
                  formatter={(val) => [formatINR(val), 'Monthly GMV']}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '1rem', border: 'none', color: '#fff', fontSize: '12px' }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#10b981"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#adminColorRev)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Category Distribution Donut Chart */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-extrabold text-gray-900">Sales by Category</h3>
            <p className="text-xs text-gray-400">Marketplace category contribution</p>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={CATEGORY_DISTRIBUTION}
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {CATEGORY_DISTRIBUTION.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val) => [`${val}%`, 'Share']}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '0.75rem', border: 'none', color: '#fff', fontSize: '11px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1 text-xs">
            {CATEGORY_DISTRIBUTION.map((c) => (
              <div key={c.name} className="flex items-center justify-between text-gray-600">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                  <span>{c.name}</span>
                </div>
                <span className="font-bold text-gray-900">{c.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Best-Selling Products Leaderboard */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div>
            <h3 className="text-base font-extrabold text-gray-900">Top Performing Products</h3>
            <p className="text-xs text-gray-400">Highest rated and most ordered marketplace listings</p>
          </div>
          <Link to="/admin/products" className="text-xs font-bold text-emerald-600 hover:underline">
            Manage All Products →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {bestSellers.map((prod) => (
            <div key={prod.id} className="p-4 rounded-2xl border border-gray-100 bg-gray-50/50 flex items-center gap-3">
              <img src={prod.images?.[0] || prod.image} alt={prod.name} className="w-12 h-12 rounded-xl object-cover bg-white" />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-gray-900 truncate">{prod.name}</div>
                <div className="text-xs text-emerald-700 font-extrabold mt-0.5">{formatINR(prod.price)}</div>
                <div className="text-[10px] text-gray-400">Sold by {prod.sellerName}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
