import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Store, 
  Package, 
  ShoppingBag, 
  CreditCard, 
  Tag, 
  ExternalLink,
  ShieldCheck,
  LogOut
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const AdminSidebar = () => {
  const { user, logout } = useAuth();

  const links = [
    { name: 'Analytics Overview', path: '/admin', icon: LayoutDashboard, exact: true },
    { name: 'Users Management', path: '/admin/users', icon: Users },
    { name: 'Sellers Directory', path: '/admin/sellers', icon: Store },
    { name: 'Products Catalog', path: '/admin/products', icon: Package },
    { name: 'Orders Ledger', path: '/admin/orders', icon: ShoppingBag },
    { name: 'Payments & Razorpay', path: '/admin/payments', icon: CreditCard },
    { name: 'Coupons & Promos', path: '/admin/coupons', icon: Tag },
  ];

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-[calc(100vh-4rem)] p-4 flex flex-col justify-between shrink-0 shadow-xl">
      <div>
        {/* Admin Tag */}
        <div className="p-3 mb-4 rounded-xl bg-gray-800/80 border border-gray-700/60 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-white truncate">{user?.name || 'Administrator'}</div>
            <div className="text-[11px] text-emerald-400 font-semibold tracking-wider uppercase">Super Admin</div>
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
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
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
      <div className="pt-4 border-t border-gray-800 space-y-2">
        <Link
          to="/"
          className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs text-gray-400 hover:bg-gray-800 hover:text-emerald-400 transition"
        >
          <span>Visit Public Storefront</span>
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
