import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  MapPin, 
  CreditCard, 
  ShoppingBag, 
  Lock, 
  Check, 
  ChevronRight,
  AlertCircle,
  Truck,
  Smartphone,
  QrCode,
  Building,
  Banknote,
  Sparkles,
  CheckCircle2,
  RefreshCw,
  Copy
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { orderService } from '../../services/orderService';
import { paymentService } from '../../services/paymentService';
import { formatINR } from '../../utils/formatters';
import { Modal } from '../../components/common/Modal';

export const Checkout = () => {
  const { cartItems, subtotal, discount, deliveryCharge, total, appliedCoupon, clearCart } = useCart();
  const { user } = useAuth();
  const { error, success, info } = useToast();
  const navigate = useNavigate();

  // Address State
  const defaultSaved = user?.savedAddresses?.find(a => a.isDefault) || user?.savedAddresses?.[0];
  const [useSavedAddress, setUseSavedAddress] = useState(Boolean(defaultSaved));
  const [selectedSavedId, setSelectedSavedId] = useState(defaultSaved?.id || '');

  const [shippingAddress, setShippingAddress] = useState({
    name: user?.name || 'Rahul Sharma',
    phone: user?.phone || '+91 98765 43210',
    street: user?.address || 'Flat 402, Sunshine Heights, Koramangala 5th Block',
    city: 'Bengaluru',
    state: 'Karnataka',
    zip: '560095',
  });

  // Payment Options State
  const [paymentTab, setPaymentTab] = useState('upi'); // 'upi' | 'card' | 'netbanking' | 'cod'
  const [selectedUpiOption, setSelectedUpiOption] = useState('gpay'); // 'qr' | 'gpay' | 'phonepe' | 'paytm' | 'bhim' | 'custom_upi'
  const [customUpiId, setCustomUpiId] = useState('customer@oksbi');
  const [upiVerified, setUpiVerified] = useState(true);

  // Card state
  const [cardDetails, setCardDetails] = useState({
    number: '4242 •••• •••• 4242',
    name: user?.name || 'Rahul Sharma',
    expiry: '12/28',
    cvv: '888'
  });

  // Bank state
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');

  // Processing Dialog Modal
  const [isProcessingModalOpen, setIsProcessingModalOpen] = useState(false);
  const [processingStep, setProcessingStep] = useState(1); // 1: Connecting, 2: Authorizing, 3: Success

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleAddressChange = (e) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });
  };

  const handleFillTestCard = () => {
    setCardDetails({
      number: '4111 2222 3333 4444',
      name: user?.name || 'Rahul Sharma',
      expiry: '09/29',
      cvv: '789'
    });
    info('Filled test card credentials.');
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    let finalAddress = shippingAddress;
    if (useSavedAddress && user?.savedAddresses) {
      const found = user.savedAddresses.find(a => a.id === selectedSavedId);
      if (found) {
        finalAddress = {
          name: found.name,
          phone: found.phone,
          street: found.street,
          city: found.city,
          state: found.state,
          zip: found.zip
        };
      }
    }

    if (!finalAddress.name || !finalAddress.street || !finalAddress.city || !finalAddress.zip) {
      error('Please complete all delivery address fields.');
      return;
    }

    // Determine method name
    let methodKey = selectedUpiOption;
    if (paymentTab === 'card') methodKey = 'card';
    else if (paymentTab === 'netbanking') methodKey = 'netbanking';
    else if (paymentTab === 'cod') methodKey = 'cod';

    setIsProcessingModalOpen(true);
    setProcessingStep(1);

    // Step 1 -> Step 2
    setTimeout(() => {
      setProcessingStep(2);
    }, 1000);

    // Step 2 -> Process & Finalize
    setTimeout(async () => {
      try {
        await paymentService.processPayment({
          method: methodKey,
          upiId: customUpiId,
          cardDetails,
          bankName: selectedBank,
          amount: total,
          user: {
            name: finalAddress.name,
            email: user?.email || 'customer@gmail.com',
            phone: finalAddress.phone || user?.phone || '+91 9876543210'
          },
          onSuccess: async (paymentResult) => {
            setProcessingStep(3);

            setTimeout(async () => {
              try {
                const createdOrder = await orderService.createOrder({
                  userId: user?.id || 'guest-user',
                  customerName: finalAddress.name,
                  customerEmail: user?.email || 'customer@gmail.com',
                  customerPhone: finalAddress.phone || user?.phone || '+91 9876543210',
                  items: cartItems,
                  subtotal,
                  discount,
                  couponCode: appliedCoupon?.code || null,
                  deliveryCharge,
                  total,
                  paymentMethod: paymentResult.paymentMethod,
                  paymentId: paymentResult.paymentId,
                  paymentStatus: paymentResult.paymentStatus || 'Paid',
                  shippingAddress: finalAddress,
                });

                clearCart();
                setIsProcessingModalOpen(false);
                success(`Payment verified! Order #${createdOrder.id} confirmed.`);
                navigate(`/order-success/${createdOrder.id}`);
              } catch (err) {
                error('Order creation failed on server.');
                setIsProcessingModalOpen(false);
              }
            }, 900);
          },
          onError: (err) => {
            error(err.message || 'Payment transaction failed.');
            setIsProcessingModalOpen(false);
          }
        });
      } catch (err) {
        error('Payment error.');
        setIsProcessingModalOpen(false);
      }
    }, 1800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <Link to="/cart" className="hover:text-emerald-600">Cart</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-gray-900 font-semibold">Secure Checkout</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Form: Delivery Address & Payment Choice */}
        <div className="lg:col-span-7 space-y-6">
          {/* Section 1: Delivery Address */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm">
                1
              </div>
              <div>
                <h3 className="text-base font-extrabold text-gray-900">Delivery Address</h3>
                <p className="text-xs text-gray-400">Where should we deliver your order?</p>
              </div>
            </div>

            {/* Saved Addresses Selector */}
            {user?.savedAddresses && user.savedAddresses.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-4 text-xs font-bold">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="addr_type"
                      checked={useSavedAddress}
                      onChange={() => setUseSavedAddress(true)}
                      className="text-emerald-600 focus:ring-emerald-500"
                    />
                    <span>Use Saved Address</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="addr_type"
                      checked={!useSavedAddress}
                      onChange={() => setUseSavedAddress(false)}
                      className="text-emerald-600 focus:ring-emerald-500"
                    />
                    <span>Add New Address</span>
                  </label>
                </div>

                {useSavedAddress && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {user.savedAddresses.map((addr) => (
                      <div
                        key={addr.id}
                        onClick={() => setSelectedSavedId(addr.id)}
                        className={`p-4 rounded-2xl border-2 cursor-pointer transition ${
                          selectedSavedId === addr.id
                            ? 'border-emerald-600 bg-emerald-50/50'
                            : 'border-gray-100 hover:border-gray-200 bg-gray-50/50'
                        }`}
                      >
                        <div className="text-xs font-bold text-gray-900 flex justify-between">
                          <span>{addr.name}</span>
                          {addr.isDefault && (
                            <span className="text-[10px] bg-emerald-200 text-emerald-900 px-1.5 py-0.2 rounded font-semibold">
                              Default
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-gray-600 mt-1 leading-relaxed">
                          <div>{addr.street}</div>
                          <div>{addr.city}, {addr.state} - {addr.zip}</div>
                          <div className="text-gray-400 mt-1">Ph: {addr.phone}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Manual / New Address Form */}
            {(!useSavedAddress || !user?.savedAddresses?.length) && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Recipient Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={shippingAddress.name}
                      onChange={handleAddressChange}
                      placeholder="Rahul Sharma"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Contact Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={shippingAddress.phone}
                      onChange={handleAddressChange}
                      placeholder="+91 98765 43210"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Street Address</label>
                  <input
                    type="text"
                    name="street"
                    required
                    value={shippingAddress.street}
                    onChange={handleAddressChange}
                    placeholder="Flat 402, Sunshine Heights, 5th Main"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">City</label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={shippingAddress.city}
                      onChange={handleAddressChange}
                      placeholder="Bengaluru"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">State</label>
                    <input
                      type="text"
                      name="state"
                      required
                      value={shippingAddress.state}
                      onChange={handleAddressChange}
                      placeholder="Karnataka"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Pin Code</label>
                    <input
                      type="text"
                      name="zip"
                      required
                      value={shippingAddress.zip}
                      onChange={handleAddressChange}
                      placeholder="560095"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section 2: Payment Hub (UPI, Cards, NetBanking, COD) */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm">
                2
              </div>
              <div>
                <h3 className="text-base font-extrabold text-gray-900">Choose Payment Method</h3>
                <p className="text-xs text-gray-400">Instant verification with 256-bit SSL encryption</p>
              </div>
            </div>

            {/* Payment Method Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => setPaymentTab('upi')}
                className={`p-3 rounded-2xl border-2 flex flex-col items-center gap-1.5 transition ${
                  paymentTab === 'upi'
                    ? 'border-emerald-600 bg-emerald-50/60 text-emerald-900'
                    : 'border-gray-100 hover:border-gray-200 bg-gray-50/50 text-gray-600'
                }`}
              >
                <Smartphone className="w-5 h-5 text-emerald-600" />
                <span className="text-xs font-bold">UPI / QR Code</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentTab('card')}
                className={`p-3 rounded-2xl border-2 flex flex-col items-center gap-1.5 transition ${
                  paymentTab === 'card'
                    ? 'border-emerald-600 bg-emerald-50/60 text-emerald-900'
                    : 'border-gray-100 hover:border-gray-200 bg-gray-50/50 text-gray-600'
                }`}
              >
                <CreditCard className="w-5 h-5 text-emerald-600" />
                <span className="text-xs font-bold">Cards</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentTab('netbanking')}
                className={`p-3 rounded-2xl border-2 flex flex-col items-center gap-1.5 transition ${
                  paymentTab === 'netbanking'
                    ? 'border-emerald-600 bg-emerald-50/60 text-emerald-900'
                    : 'border-gray-100 hover:border-gray-200 bg-gray-50/50 text-gray-600'
                }`}
              >
                <Building className="w-5 h-5 text-emerald-600" />
                <span className="text-xs font-bold">Net Banking</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentTab('cod')}
                className={`p-3 rounded-2xl border-2 flex flex-col items-center gap-1.5 transition ${
                  paymentTab === 'cod'
                    ? 'border-emerald-600 bg-emerald-50/60 text-emerald-900'
                    : 'border-gray-100 hover:border-gray-200 bg-gray-50/50 text-gray-600'
                }`}
              >
                <Banknote className="w-5 h-5 text-emerald-600" />
                <span className="text-xs font-bold">Cash On Delivery</span>
              </button>
            </div>

            {/* TAB 1: UPI & QR Code */}
            {paymentTab === 'upi' && (
              <div className="p-5 rounded-2xl bg-emerald-50/40 border border-emerald-100 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-emerald-900 uppercase tracking-wider">
                    Select UPI Payment Option
                  </span>
                  <span className="text-[11px] bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded-full font-bold">
                    Zero Extra Fee
                  </span>
                </div>

                {/* UPI Apps Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {[
                    { id: 'gpay', name: 'Google Pay', icon: '🟢' },
                    { id: 'phonepe', name: 'PhonePe', icon: '🟣' },
                    { id: 'paytm', name: 'Paytm UPI', icon: '🔵' },
                    { id: 'bhim', name: 'BHIM UPI', icon: '🟠' },
                    { id: 'qr', name: 'Scan UPI QR Code', icon: '📱' },
                    { id: 'custom_upi', name: 'Enter UPI ID', icon: '✍️' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedUpiOption(opt.id)}
                      className={`p-3 rounded-xl border-2 flex items-center gap-2 text-left transition ${
                        selectedUpiOption === opt.id
                          ? 'border-emerald-600 bg-white shadow-sm font-bold text-gray-900'
                          : 'border-emerald-100/80 bg-white/70 hover:bg-white text-gray-700 text-xs font-medium'
                      }`}
                    >
                      <span className="text-base">{opt.icon}</span>
                      <span className="text-xs truncate">{opt.name}</span>
                    </button>
                  ))}
                </div>

                {/* QR Code Scanner Display */}
                {selectedUpiOption === 'qr' && (
                  <div className="bg-white rounded-2xl p-5 border border-emerald-200 text-center space-y-3">
                    <div className="text-xs font-bold text-gray-800">Scan & Pay Using Any UPI App</div>
                    {/* Visual QR Code Generator */}
                    <div className="w-44 h-44 mx-auto p-3 bg-white border-2 border-dashed border-emerald-500 rounded-2xl flex flex-col items-center justify-center shadow-sm">
                      <QrCode className="w-28 h-28 text-emerald-800" />
                      <span className="text-[10px] font-extrabold text-emerald-700 mt-1 uppercase">
                        MDC • {formatINR(total)}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-500">
                      Scan with Google Pay, PhonePe, Paytm, or BHIM. Click "Authorize & Pay" to simulate scan confirmation.
                    </p>
                  </div>
                )}

                {/* Custom UPI ID Input */}
                {selectedUpiOption === 'custom_upi' && (
                  <div className="bg-white rounded-2xl p-4 border border-emerald-200 space-y-2">
                    <label className="block text-xs font-bold text-gray-700">Enter Virtual Payment Address (VPA)</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={customUpiId}
                        onChange={(e) => setCustomUpiId(e.target.value)}
                        placeholder="e.g. yourname@okhdfcbank"
                        className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-xs font-bold text-gray-900 focus:outline-none focus:border-emerald-500"
                      />
                      <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-bold bg-emerald-50 px-3 py-1 rounded-xl">
                        <Check className="w-3.5 h-3.5" />
                        Verified
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: Credit / Debit Cards */}
            {paymentTab === 'card' && (
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-gray-900 uppercase tracking-wider">
                    Credit / Debit Cards
                  </span>
                  <button
                    type="button"
                    onClick={handleFillTestCard}
                    className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Auto-Fill Test Card</span>
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Card Number</label>
                    <input
                      type="text"
                      value={cardDetails.number}
                      onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                      placeholder="4242 4242 4242 4242"
                      className="w-full bg-white border border-gray-200 rounded-xl p-2.5 text-xs sm:text-sm font-mono font-bold text-gray-900 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Cardholder Name</label>
                      <input
                        type="text"
                        value={cardDetails.name}
                        onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                        placeholder="Rahul Sharma"
                        className="w-full bg-white border border-gray-200 rounded-xl p-2.5 text-xs text-gray-900 focus:outline-none focus:border-emerald-500"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Expiry</label>
                        <input
                          type="text"
                          value={cardDetails.expiry}
                          onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                          placeholder="MM/YY"
                          className="w-full bg-white border border-gray-200 rounded-xl p-2.5 text-xs font-mono text-gray-900 focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">CVV</label>
                        <input
                          type="password"
                          value={cardDetails.cvv}
                          onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                          placeholder="•••"
                          maxLength={4}
                          className="w-full bg-white border border-gray-200 rounded-xl p-2.5 text-xs font-mono text-gray-900 focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: Net Banking */}
            {paymentTab === 'netbanking' && (
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-4">
                <span className="text-xs font-extrabold text-gray-900 uppercase tracking-wider block">
                  Select Popular Bank
                </span>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra', 'Punjab National Bank'].map((bank) => (
                    <button
                      key={bank}
                      type="button"
                      onClick={() => setSelectedBank(bank)}
                      className={`p-3 rounded-xl border-2 text-xs font-bold transition text-left ${
                        selectedBank === bank
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                          : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {bank}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: Cash on Delivery */}
            {paymentTab === 'cod' && (
              <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200 space-y-2">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-xs sm:text-sm">
                  <Banknote className="w-5 h-5 text-amber-600" />
                  <span>Cash on Doorstep Delivery (COD)</span>
                </div>
                <p className="text-xs text-amber-800 leading-relaxed">
                  You can pay with cash or scan the delivery executive's UPI QR code upon receipt of your package.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar: Order Summary & Place Order CTA */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
            <h3 className="text-base font-extrabold text-gray-900 pb-3 border-b border-gray-100">
              Order Review ({cartItems.length} items)
            </h3>

            {/* Cart Items List */}
            <div className="max-h-60 overflow-y-auto divide-y divide-gray-100 pr-1">
              {cartItems.map((item) => (
                <div key={item.productId} className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded-xl bg-gray-50 border border-gray-100 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-gray-900 truncate">
                        {item.name}
                      </div>
                      <div className="text-[11px] text-gray-400">
                        Qty: {item.quantity} × {formatINR(item.price)}
                      </div>
                    </div>
                  </div>
                  <div className="text-xs font-extrabold text-gray-900 shrink-0 pl-2">
                    {formatINR(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            {/* Price Calculations */}
            <div className="space-y-2.5 pt-4 border-t border-gray-100 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-gray-900">{formatINR(subtotal)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Coupon Discount ({appliedCoupon?.code})</span>
                  <span>- {formatINR(discount)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Delivery Charges</span>
                <span className="font-semibold text-gray-900">
                  {deliveryCharge === 0 ? (
                    <span className="text-emerald-600 font-bold">FREE</span>
                  ) : (
                    formatINR(deliveryCharge)
                  )}
                </span>
              </div>

              <div className="pt-3 border-t border-gray-100 flex justify-between items-baseline text-base font-black text-gray-900">
                <span>Total Payable</span>
                <span className="text-emerald-700 text-lg">{formatINR(total)}</span>
              </div>
            </div>

            {/* Place Order CTA */}
            <button
              onClick={handlePlaceOrder}
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-emerald-600/25 transition transform active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>
                {paymentTab === 'cod'
                  ? `Confirm Order (${formatINR(total)} COD)`
                  : `Authorize & Pay ${formatINR(total)}`}
              </span>
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-gray-400 text-center">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>UPI & Card signature verified. 100% Secure Checkout.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Payment Gateway Processing Modal */}
      <Modal
        isOpen={isProcessingModalOpen}
        onClose={() => {}}
        title="Payment Processing Gateway"
        maxWidth="max-w-md"
      >
        <div className="p-6 text-center space-y-6">
          {processingStep < 3 ? (
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto animate-spin">
              <RefreshCw className="w-8 h-8" />
            </div>
          ) : (
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>
          )}

          <div>
            <h4 className="text-lg font-black text-gray-900">
              {processingStep === 1
                ? 'Connecting to Payment Network...'
                : processingStep === 2
                ? 'Requesting UPI / Bank Approval...'
                : 'Payment Successfully Verified!'}
            </h4>
            <p className="text-xs text-gray-500 mt-1">
              {processingStep === 1
                ? 'Securing 256-bit encrypted handshake with banking gateway'
                : processingStep === 2
                ? `Authorizing ${formatINR(total)} transaction`
                : 'Generating order tracking number & receipt'}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-emerald-500 h-full transition-all duration-500 rounded-full"
              style={{
                width: processingStep === 1 ? '35%' : processingStep === 2 ? '75%' : '100%'
              }}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};
