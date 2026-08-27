import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Mail, Phone, MapPin, ShieldCheck, ArrowRight, CheckCircle2, Heart } from 'lucide-react';
import { CATEGORIES } from '../../utils/seedData';
import { useToast } from '../../context/ToastContext';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const { success } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    success('Thank you for subscribing to MDC Weekly Deals!');
    setEmail('');
  };

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-gray-800">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">100% Verified Sellers</h4>
              <p className="text-xs text-gray-400 mt-1">Every merchant is KYC audited for authentic product quality.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Free Doorstep Delivery</h4>
              <p className="text-xs text-gray-400 mt-1">On all orders above ₹399 with fast nationwide carrier tracking.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Razorpay Secure Checkout</h4>
              <p className="text-xs text-gray-400 mt-1">Encrypted 256-bit transactions for UPI, Cards, and NetBanking.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">24/7 Customer Care</h4>
              <p className="text-xs text-gray-400 mt-1">Dedicated priority support + AI Assistant for instant help.</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <span className="text-lg font-extrabold text-white tracking-tight">
                Market Development Centre
              </span>
            </Link>

            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              MDC is a premier multi-vendor e-commerce platform empowering local producers, artisans, and electronics retailers to reach millions of consumers across India with seamless delivery and trusted service.
            </p>

            {/* Newsletter */}
            <form onSubmit={handleSubscribe} className="pt-2">
              <div className="text-xs font-bold text-white mb-2">Subscribe to Exclusive Flash Deals</div>
              <div className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-emerald-500"
                  required
                />
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1 shadow-sm"
                >
                  <span>Join</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>

          {/* Column 2: Categories */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Top Categories</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/products?category=${encodeURIComponent(cat.name)}`}
                    className="hover:text-emerald-400 transition"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Customer Portal */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Customer Care</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><Link to="/customer/orders" className="hover:text-emerald-400 transition">Track My Order</Link></li>
              <li><Link to="/cart" className="hover:text-emerald-400 transition">Shopping Cart</Link></li>
              <li><Link to="/wishlist" className="hover:text-emerald-400 transition">My Wishlist</Link></li>
              <li><Link to="/customer" className="hover:text-emerald-400 transition">Customer Dashboard</Link></li>
              <li><span className="text-gray-500 cursor-not-allowed">Return Policy (7 Days)</span></li>
              <li><span className="text-gray-500 cursor-not-allowed">Terms of Service</span></li>
            </ul>
          </div>

          {/* Column 4: Seller & Admin */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Merchant & Admin</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><Link to="/seller" className="text-teal-400 font-semibold hover:underline">Seller Hub</Link></li>
              <li><Link to="/seller/products/new" className="hover:text-emerald-400 transition">List New Product</Link></li>
              <li><Link to="/admin" className="text-emerald-400 font-semibold hover:underline">Admin Control Centre</Link></li>
              <li><Link to="/login" className="hover:text-emerald-400 transition">Merchant Login</Link></li>
              <li><Link to="/register" className="hover:text-emerald-400 transition">Register as Seller</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            © {new Date().getFullYear()} <strong>Market Development Centre (MDC)</strong>. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-gray-400">
            <span>Powered by Netlify & MongoDB Atlas</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              Secured with <strong className="text-emerald-400">Razorpay</strong>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
