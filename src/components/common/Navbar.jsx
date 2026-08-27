import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  Heart, 
  User, 
  Menu, 
  X, 
  ChevronDown, 
  Store, 
  ShieldCheck, 
  Layers, 
  LogOut, 
  Sparkles,
  PackageCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { SearchBar } from '../product/SearchBar';
import { CATEGORIES } from '../../utils/seedData';

export const Navbar = () => {
  const { user, logout, switchDemoRole, isAdmin, isSeller, isCustomer } = useAuth();
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      {/* Top Banner / Announcement Bar */}
      <div className="bg-gradient-to-r from-emerald-700 via-teal-700 to-emerald-800 text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-gray-900 text-[10px] font-extrabold px-1.5 py-0.5 rounded">
              SPECIAL OFFER
            </span>
            <span className="hidden sm:inline font-medium">
              Free Shipping on orders above ₹399! Use coupon code <strong className="underline font-bold">FREESHIP</strong>
            </span>
            <span className="sm:hidden font-medium">Free Delivery above ₹399</span>
          </div>

          {/* Quick Demo Role Switcher in header */}
          <div className="flex items-center gap-2 text-[11px]">
            <span className="text-emerald-200 hidden md:inline">Test Roles:</span>
            <button
              onClick={() => switchDemoRole('customer')}
              className={`px-2 py-0.5 rounded font-semibold transition ${
                isCustomer ? 'bg-white text-emerald-800' : 'text-emerald-100 hover:bg-white/20'
              }`}
            >
              Customer
            </button>
            <button
              onClick={() => switchDemoRole('seller')}
              className={`px-2 py-0.5 rounded font-semibold transition ${
                isSeller ? 'bg-white text-emerald-800' : 'text-emerald-100 hover:bg-white/20'
              }`}
            >
              Seller
            </button>
            <button
              onClick={() => switchDemoRole('admin')}
              className={`px-2 py-0.5 rounded font-semibold transition ${
                isAdmin ? 'bg-white text-emerald-800' : 'text-emerald-100 hover:bg-white/20'
              }`}
            >
              Admin
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          {/* Logo & Brand */}
          <div className="flex items-center gap-6 shrink-0">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20 group-hover:scale-105 transition">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-base sm:text-lg tracking-tight text-gray-900 leading-none">
                  Market Development Centre
                </span>
                <span className="text-[10px] font-bold text-emerald-600 tracking-widest uppercase mt-0.5">
                  MDC Marketplace
                </span>
              </div>
            </Link>

            {/* Categories Dropdown button (Desktop) */}
            <div className="relative hidden lg:block">
              <button
                onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-gray-700 hover:bg-gray-100 transition"
              >
                <Layers className="w-4 h-4 text-emerald-600" />
                <span>Categories</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
              </button>

              {categoryDropdownOpen && (
                <div
                  onMouseLeave={() => setCategoryDropdownOpen(false)}
                  className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl border border-gray-100 shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                >
                  <div className="px-3 py-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    Browse Categories
                  </div>
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/products?category=${encodeURIComponent(cat.name)}`}
                      onClick={() => setCategoryDropdownOpen(false)}
                      className="flex items-center justify-between px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition"
                    >
                      <span>{cat.name}</span>
                      <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.2 rounded">
                        {cat.itemCount}
                      </span>
                    </Link>
                  ))}
                  <div className="pt-1.5 mt-1.5 border-t border-gray-100 px-3">
                    <Link
                      to="/categories"
                      onClick={() => setCategoryDropdownOpen(false)}
                      className="text-xs font-bold text-emerald-600 hover:underline block py-1"
                    >
                      View All 9 Categories →
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Search Bar (Desktop / Tablet) */}
          <div className="hidden md:flex flex-1 max-w-xl mx-2">
            <SearchBar />
          </div>

          {/* Actions: Seller Link, Wishlist, Cart, Account */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Become a Seller link */}
            <Link
              to="/seller"
              className="hidden xl:flex items-center gap-1.5 text-xs font-bold text-teal-700 bg-teal-50 hover:bg-teal-100 px-3 py-2 rounded-xl transition"
            >
              <Store className="w-4 h-4" />
              <span>Seller Portal</span>
            </Link>

            {/* Wishlist Icon */}
            <Link
              to="/wishlist"
              className="relative p-2.5 rounded-xl text-gray-600 hover:bg-gray-100 hover:text-rose-500 transition"
              title="View Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Icon */}
            <Link
              to="/cart"
              className="relative p-2.5 rounded-xl text-gray-600 hover:bg-gray-100 hover:text-emerald-600 transition"
              title="View Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute top-1 right-1 bg-emerald-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-white">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* User Account Menu */}
            <div className="relative">
              {user ? (
                <div>
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-2 rounded-xl border border-gray-200 hover:border-emerald-300 hover:bg-gray-50 transition"
                  >
                    <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs">
                      {user.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <div className="hidden sm:block text-left">
                      <div className="text-xs font-bold text-gray-900 leading-tight truncate max-w-[100px]">
                        {user.name.split(' ')[0]}
                      </div>
                      <div className="text-[10px] text-emerald-600 font-semibold capitalize leading-none">
                        {user.role}
                      </div>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-gray-400 hidden sm:block" />
                  </button>

                  {userDropdownOpen && (
                    <div
                      onMouseLeave={() => setUserDropdownOpen(false)}
                      className="absolute right-0 mt-2 w-56 bg-white rounded-2xl border border-gray-100 shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                    >
                      <div className="px-4 py-2 border-b border-gray-100">
                        <div className="text-xs font-bold text-gray-900 truncate">{user.name}</div>
                        <div className="text-[11px] text-gray-400 truncate">{user.email}</div>
                      </div>

                      {/* Customer Links */}
                      <Link
                        to="/customer"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition"
                      >
                        <User className="w-4 h-4" />
                        <span>Customer Dashboard</span>
                      </Link>
                      <Link
                        to="/customer/orders"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition"
                      >
                        <PackageCheck className="w-4 h-4" />
                        <span>My Orders & Tracking</span>
                      </Link>

                      {/* Seller Portal Link */}
                      {user.role === 'seller' && (
                        <Link
                          to="/seller"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-teal-700 bg-teal-50/60 hover:bg-teal-100 transition"
                        >
                          <Store className="w-4 h-4" />
                          <span>Seller Dashboard</span>
                        </Link>
                      )}

                      {/* Admin Portal Link */}
                      {user.role === 'admin' && (
                        <Link
                          to="/admin"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 transition"
                        >
                          <ShieldCheck className="w-4 h-4" />
                          <span>Admin Control Panel</span>
                        </Link>
                      )}

                      <div className="pt-1.5 mt-1.5 border-t border-gray-100">
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            logout();
                          }}
                          className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition text-left"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className="text-xs font-bold text-gray-700 hover:text-emerald-600 px-3 py-2 rounded-xl hover:bg-gray-50 transition"
                  >
                    Log In
                  </Link>
                  <Link
                    to="/register"
                    className="text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-3.5 py-2 rounded-xl transition shadow-sm"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-700 hover:bg-gray-100 rounded-xl md:hidden transition"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="pb-3 md:hidden">
          <SearchBar />
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 px-4 pt-2 pb-6 space-y-4 animate-in slide-in-from-top-3 duration-200">
          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Navigation</div>
          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-gray-50 text-xs font-bold text-gray-800 hover:bg-emerald-50"
            >
              All Products
            </Link>
            <Link
              to="/categories"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-gray-50 text-xs font-bold text-gray-800 hover:bg-emerald-50"
            >
              Categories
            </Link>
            <Link
              to="/seller"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-teal-50 text-xs font-bold text-teal-800"
            >
              Seller Portal
            </Link>
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-emerald-50 text-xs font-bold text-emerald-800"
            >
              Admin Portal
            </Link>
          </div>

          <div className="pt-2 border-t border-gray-100">
            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Switch Demo Session</div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  switchDemoRole('customer');
                  setMobileMenuOpen(false);
                }}
                className="flex-1 py-2 text-xs font-bold rounded-lg bg-gray-100 hover:bg-emerald-600 hover:text-white"
              >
                Customer
              </button>
              <button
                onClick={() => {
                  switchDemoRole('seller');
                  setMobileMenuOpen(false);
                }}
                className="flex-1 py-2 text-xs font-bold rounded-lg bg-gray-100 hover:bg-teal-600 hover:text-white"
              >
                Seller
              </button>
              <button
                onClick={() => {
                  switchDemoRole('admin');
                  setMobileMenuOpen(false);
                }}
                className="flex-1 py-2 text-xs font-bold rounded-lg bg-gray-100 hover:bg-gray-900 hover:text-white"
              >
                Admin
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
