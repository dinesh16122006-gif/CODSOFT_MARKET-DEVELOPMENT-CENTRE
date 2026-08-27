import React, { useState, useEffect } from 'react';
import { Store, ShieldCheck, Check, X, Ban, Search, ExternalLink } from 'lucide-react';
import { getStoredItem, setStoredItem, STORAGE_KEYS } from '../../utils/storage';
import { SELLERS } from '../../utils/seedData';
import { useToast } from '../../context/ToastContext';
import { formatINR } from '../../utils/formatters';

export const AdminSellers = () => {
  const [sellers, setSellers] = useState([]);
  const [search, setSearch] = useState('');
  const { success, warning } = useToast();

  const fetchSellers = () => {
    const list = getStoredItem(STORAGE_KEYS.SELLERS, SELLERS);
    setSellers(list);
  };

  useEffect(() => {
    fetchSellers();
  }, []);

  const handleUpdateStatus = (sellerId, newStatus) => {
    const updated = sellers.map((s) => {
      if (s.id === sellerId) {
        return { ...s, status: newStatus };
      }
      return s;
    });
    setSellers(updated);
    setStoredItem(STORAGE_KEYS.SELLERS, updated);
    if (newStatus === 'approved') success('Seller store approved.');
    else warning(`Seller store is now ${newStatus.toUpperCase()}.`);
  };

  const filtered = sellers.filter((s) =>
    s.storeName.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">
            Merchants & Sellers Directory ({sellers.length})
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Audit store verifications, approve onboarding merchants, and monitor merchant ratings
          </p>
        </div>
      </div>

      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search stores or merchant email..."
          className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500 shadow-sm"
        />
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-gray-50 text-gray-400 uppercase tracking-wider font-bold border-b border-gray-100">
                <th className="py-3.5 px-4">Store Profile</th>
                <th className="py-3.5 px-4">Contact</th>
                <th className="py-3.5 px-4">Total GMV</th>
                <th className="py-3.5 px-4">Rating</th>
                <th className="py-3.5 px-4">KYC Status</th>
                <th className="py-3.5 px-4 text-right">Moderation Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50/70 transition">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={s.image}
                        alt={s.storeName}
                        className="w-10 h-10 object-cover rounded-xl bg-gray-100 border border-gray-200"
                      />
                      <div>
                        <div className="font-bold text-gray-900">{s.storeName}</div>
                        <div className="text-[10px] text-gray-400">ID: {s.id}</div>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <div>{s.email}</div>
                    <div className="text-gray-400">{s.phone}</div>
                  </td>

                  <td className="py-3.5 px-4 font-black text-gray-900">
                    {formatINR(s.totalSales)}
                  </td>

                  <td className="py-3.5 px-4 font-bold text-gray-900">
                    ★ {s.rating}
                  </td>

                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-bold text-[11px] uppercase tracking-wider ${
                        s.status === 'approved'
                          ? 'bg-emerald-100 text-emerald-800'
                          : s.status === 'suspended'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {s.status}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-right space-x-2">
                    {s.status !== 'approved' && (
                      <button
                        onClick={() => handleUpdateStatus(s.id, 'approved')}
                        className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold rounded-lg transition"
                      >
                        Approve
                      </button>
                    )}
                    {s.status !== 'suspended' && (
                      <button
                        onClick={() => handleUpdateStatus(s.id, 'suspended')}
                        className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold rounded-lg transition"
                      >
                        Suspend
                      </button>
                    )}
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
