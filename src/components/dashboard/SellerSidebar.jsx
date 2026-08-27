import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  PlusCircle, 
  ShoppingBag, 
  Store, 
  ExternalLink,
  LogOut
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const SellerSidebar = () => {
  const { user, logout } = useAuth();

  const links = [
    { name: 'Seller Overview', path: '/seller', icon: LayoutDashboard, exact: true },
    { name: 'Products Inventory', path: '/seller/products', icon: Package, exact: true },
    { name: 'Add New Product', path: '/seller/products/new', icon: PlusCircle },
    { name: 'Order Fulfillment', path: '/seller/orders', icon: ShoppingBag },
    { name: 'Store Profile', path: '/seller/profile', icon: Store },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-[calc(100vh-4rem)] p-4 flex flex-col justify-between shrink-0 shadow-xl">
      <div>
        {/* Seller Tag */}
        <div className="p-3 mb-4 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center font-bold">
            <Store className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-white truncate">{user?.storeName || user?.name || 'Seller Store'}</div>
            <div className="text-[11px] text-teal-400 font-semibold tracking-wider uppercase">Verified Merchant</div>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.exact}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition ${
                    isActive
                      ? 'bg-teal-600 text-white shadow-md shadow-teal-600/30'
                      : 'text-gray-300 hover:bg-slate-800 hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{link.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Footer link to public store */}
      <div className="pt-4 border-t border-slate-800 space-y-2">
        <Link
          to="/"
          className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs text-gray-400 hover:bg-slate-800 hover:text-teal-400 transition"
        >
          <span>View Public Marketplace</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
        <button
          onClick={logout}
          className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-950/40 hover:text-rose-300 transition text-left"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};
