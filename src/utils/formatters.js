// Utility formatting helpers for currency, dates, order status

/**
 * Format number as Indian Rupee (₹)
 * @param {number} amount
 * @returns {string} e.g. "₹89,999"
 */
export const formatINR = (amount) => {
  if (amount === undefined || amount === null || isNaN(amount)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format ISO date string into readable date
 * @param {string|Date} dateStr
 * @returns {string} e.g. "25 Aug 2026, 10:30 AM"
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

/**
 * Return badge color classes based on order status
 */
export const getOrderStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'delivered':
      return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    case 'shipped':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'processing':
    case 'packed':
      return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'out for delivery':
      return 'bg-purple-100 text-purple-800 border-purple-200';
    case 'cancelled':
      return 'bg-rose-100 text-rose-800 border-rose-200';
    case 'order placed':
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

/**
 * Return badge color classes based on payment status
 */
export const getPaymentStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'paid':
    case 'success':
      return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    case 'pending':
      return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'failed':
    case 'refunded':
      return 'bg-rose-100 text-rose-800 border-rose-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};
