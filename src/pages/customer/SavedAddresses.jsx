import React, { useState } from 'react';
import { Plus, MapPin, Trash2, CheckCircle2, Building, Home } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Modal } from '../../components/common/Modal';
import { useToast } from '../../context/ToastContext';

export const SavedAddresses = () => {
  const { user, updateUser } = useAuth();
  const { success, error } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const addresses = user?.savedAddresses || [
    {
      id: 'addr-default-1',
      name: user?.name || 'Primary Residence',
      phone: user?.phone || '+91 98765 43210',
      street: user?.address || 'Flat 402, Sunshine Heights, Koramangala 5th Block',
      city: 'Bengaluru',
      state: 'Karnataka',
      zip: '560095',
      isDefault: true
    }
  ];

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zip: '',
    isDefault: false
  });

  const handleAddAddress = async (e) => {
    e.preventDefault();
    const newAddr = {
      ...formData,
      id: `addr-${Date.now()}`
    };

    let updated = [...addresses];
    if (newAddr.isDefault) {
      updated = updated.map(a => ({ ...a, isDefault: false }));
    }
    updated.push(newAddr);

    try {
      await updateUser({ savedAddresses: updated });
      success('Address saved successfully.');
      setIsModalOpen(false);
      setFormData({ name: '', phone: '', street: '', city: '', state: '', zip: '', isDefault: false });
    } catch (err) {
      error('Failed to save address.');
    }
  };

  const handleSetDefault = async (addrId) => {
    const updated = addresses.map(a => ({
      ...a,
      isDefault: a.id === addrId
    }));
    await updateUser({ savedAddresses: updated });
    success('Default address updated.');
  };

  const handleDelete = async (addrId) => {
    if (addresses.length <= 1) {
      error('You must keep at least one delivery address.');
      return;
    }
    const updated = addresses.filter(a => a.id !== addrId);
    await updateUser({ savedAddresses: updated });
    success('Address removed.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-200">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
            Saved Delivery Addresses
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Manage destinations for fast 1-click checkout
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Address</span>
        </button>
      </div>

      {/* Addresses Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className={`bg-white rounded-2xl p-5 border-2 transition relative flex flex-col justify-between ${
              addr.isDefault ? 'border-emerald-500 shadow-sm' : 'border-gray-100'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <Home className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-bold text-gray-900">{addr.name}</span>
                </div>
                {addr.isDefault && (
                  <span className="text-[11px] font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                    Default
                  </span>
                )}
              </div>

              <div className="text-xs text-gray-600 space-y-0.5 leading-relaxed pl-10">
                <div>{addr.street}</div>
                <div>{addr.city}, {addr.state} - {addr.zip}</div>
                <div className="text-gray-400 pt-1">Phone: {addr.phone}</div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 mt-3 border-t border-gray-100 pl-10">
              {!addr.isDefault ? (
                <button
                  onClick={() => handleSetDefault(addr.id)}
                  className="text-xs font-bold text-emerald-600 hover:underline"
                >
                  Set as Default
                </button>
              ) : (
                <span className="text-xs font-semibold text-gray-400">Primary Delivery</span>
              )}

              <button
                onClick={() => handleDelete(addr.id)}
                className="p-1 text-gray-400 hover:text-rose-600 rounded-lg transition"
                title="Delete address"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Address Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Delivery Address"
      >
        <form onSubmit={handleAddAddress} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Label (e.g. Home, Office)</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Rahul (Home)"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Contact Phone</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Street Address</label>
            <input
              type="text"
              required
              value={formData.street}
              onChange={(e) => setFormData({ ...formData, street: e.target.value })}
              placeholder="Flat / Building / Locality"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">City</label>
              <input
                type="text"
                required
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="City"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">State</label>
              <input
                type="text"
                required
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                placeholder="State"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Pin Code</label>
              <input
                type="text"
                required
                value={formData.zip}
                onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                placeholder="560095"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-gray-700">
              <input
                type="checkbox"
                checked={formData.isDefault}
                onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                className="rounded text-emerald-600 focus:ring-emerald-500"
              />
              <span>Set as default shipping address</span>
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-100 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-sm"
            >
              Save Address
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
