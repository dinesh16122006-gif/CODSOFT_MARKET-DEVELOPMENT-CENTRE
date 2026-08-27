import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShoppingBag, 
  Heart, 
  MapPin, 
  Clock, 
  PackageCheck, 
  ArrowRight, 
  User, 
  Phone, 
  Mail, 
  Edit3,
  Check
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { orderService } from '../../services/orderService';
import { formatINR, formatDate, getOrderStatusColor } from '../../utils/formatters';

export const CustomerDashboard = () => {
  const { user, updateUser } = useAuth();
  const { wishlistCount } = useWishlist();
  const { itemCount } = useCart();
  const [orders, setOrders] = useState([]);
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });

  useEffect(() => {
    const loadOrders = async () => {
      if (user?.id) {
        try {
          const userOrders = await orderService.getUserOrders(user.id);
          setOrders(userOrders);
        } catch (e) {
          console.error(e);
        }
      }
    };
    loadOrders();
  }, [user?.id]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    await updateUser(profileData);
    setEditingProfile(false);
  };

  const recentOrder = orders[0];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-700 via-teal-700 to-emerald-800 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-200">
            Customer Portal
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
            Hello, {user?.name || 'Valued Shopper'}!
          </h1>
          <p className="text-xs sm:text-sm text-emerald-100 mt-1">
            Manage your purchases, track live dispatches, and update shipping details
          </p>
        </div>

        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-emerald-900 font-extrabold text-xs sm:text-sm rounded-xl shadow-md hover:bg-emerald-50 transition shrink-0"
        >
          <span>Explore Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div className="text-2xl font-black text-gray-900">{orders.length}</div>
          <div className="text-xs text-gray-400 font-medium">Total Orders</div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center mb-3">
            <Heart className="w-5 h-5" />
          </div>
          <div className="text-2xl font-black text-gray-900">{wishlistCount}</div>
          <div className="text-xs text-gray-400 font-medium">Wishlist Items</div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-3">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div className="text-2xl font-black text-gray-900">{itemCount}</div>
          <div className="text-xs text-gray-400 font-medium">Items in Cart</div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-3">
            <MapPin className="w-5 h-5" />
          </div>
          <div className="text-2xl font-black text-gray-900">{user?.savedAddresses?.length || 1}</div>
          <div className="text-xs text-gray-400 font-medium">Saved Addresses</div>
        </div>
      </div>

      {/* Profile Details & Recent Order Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <h3 className="text-base font-extrabold text-gray-900">Personal Information</h3>
            <button
              onClick={() => setEditingProfile(!editingProfile)}
              className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{editingProfile ? 'Cancel' : 'Edit Profile'}</span>
            </button>
          </div>

          {editingProfile ? (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Phone</label>
                <input
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Default Address</label>
                <textarea
                  rows={2}
                  value={profileData.address}
                  onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm"
              >
                Save Changes
              </button>
            </form>
          ) : (
            <div className="space-y-4 text-xs">
              <div className="flex items-center gap-3 text-gray-600">
                <User className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  Name: <strong className="text-gray-900">{user?.name}</strong>
                </span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  Email: <strong className="text-gray-900">{user?.email}</strong>
                </span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  Phone: <strong className="text-gray-900">{user?.phone || 'Not specified'}</strong>
                </span>
              </div>
              <div className="flex items-start gap-3 text-gray-600">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  Address: <strong className="text-gray-900">{user?.address || 'Koramangala, Bengaluru, Karnataka'}</strong>
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Recent Order Preview */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <h3 className="text-base font-extrabold text-gray-900">Latest Purchase</h3>
            <Link to="/customer/orders" className="text-xs font-bold text-emerald-600 hover:underline">
              View All Orders →
            </Link>
          </div>

          {recentOrder ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-xs font-extrabold text-gray-900">{recentOrder.id}</span>
                  <div className="text-[11px] text-gray-400">{formatDate(recentOrder.createdAt)}</div>
                </div>
                <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${getOrderStatusColor(recentOrder.orderStatus)}`}>
                  {recentOrder.orderStatus}
                </span>
              </div>

              {/* Items */}
              <div className="space-y-2">
                {recentOrder.items.slice(0, 2).map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-2 rounded-xl bg-gray-50">
                    <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded-lg bg-white" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-gray-900 truncate">{item.name}</div>
                      <div className="text-[11px] text-gray-400">Qty: {item.quantity} • {formatINR(item.price)}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-xs text-gray-500 font-medium">Total: <strong className="text-gray-900">{formatINR(recentOrder.total)}</strong></span>
                <Link
                  to={`/customer/orders/${recentOrder.id}`}
                  className="flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-700 hover:underline"
                >
                  <PackageCheck className="w-4 h-4" />
                  <span>Track Timeline</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-400 text-xs">
              No orders placed yet. Start shopping!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
