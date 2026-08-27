import { getStoredItem, setStoredItem, STORAGE_KEYS } from '../utils/storage';
import { DEMO_ORDERS, COUPONS, PRODUCTS } from '../utils/seedData';

export const orderService = {
  createOrder: async (orderData) => {
    const orders = getStoredItem(STORAGE_KEYS.ORDERS, DEMO_ORDERS);
    const orderId = `MDC-ORD-${Math.floor(10000 + Math.random() * 90000)}`;

    const newOrder = {
      id: orderId,
      userId: orderData.userId,
      customerName: orderData.customerName,
      customerEmail: orderData.customerEmail,
      customerPhone: orderData.customerPhone,
      items: orderData.items,
      subtotal: orderData.subtotal,
      discount: orderData.discount || 0,
      couponCode: orderData.couponCode || null,
      deliveryCharge: orderData.deliveryCharge || 0,
      total: orderData.total,
      paymentMethod: orderData.paymentMethod || 'Razorpay Online',
      paymentId: orderData.paymentId || `pay_rzp_${Date.now()}`,
      paymentStatus: 'Paid',
      orderStatus: 'Order Placed',
      timeline: [
        {
          status: 'Order Placed',
          timestamp: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
          completed: true,
          note: 'Your order has been placed successfully.'
        },
        {
          status: 'Payment Confirmed',
          timestamp: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
          completed: true,
          note: `Payment verified via ${orderData.paymentMethod || 'Razorpay'}.`
        },
        {
          status: 'Processing',
          timestamp: 'Expected within 24 hours',
          completed: false,
          note: 'Seller is preparing your items for packaging.'
        },
        {
          status: 'Shipped',
          timestamp: 'Expected within 2-3 days',
          completed: false,
          note: 'Carrier tracking will be provided upon dispatch.'
        },
        {
          status: 'Out for Delivery',
          timestamp: 'Expected in 3-5 days',
          completed: false,
          note: 'Courier delivery agent will contact you.'
        },
        {
          status: 'Delivered',
          timestamp: 'Expected in 4-6 days',
          completed: false,
          note: 'Package will be delivered to your doorstep.'
        }
      ],
      shippingAddress: orderData.shippingAddress,
      createdAt: new Date().toISOString()
    };

    orders.unshift(newOrder);
    setStoredItem(STORAGE_KEYS.ORDERS, orders);

    // Decrement stock for ordered items
    const products = getStoredItem(STORAGE_KEYS.PRODUCTS, PRODUCTS);
    orderData.items.forEach(item => {
      const prodIndex = products.findIndex(p => p.id === item.productId);
      if (prodIndex !== -1) {
        products[prodIndex].stock = Math.max(0, products[prodIndex].stock - item.quantity);
      }
    });
    setStoredItem(STORAGE_KEYS.PRODUCTS, products);

    return newOrder;
  },

  getUserOrders: async (userId) => {
    const orders = getStoredItem(STORAGE_KEYS.ORDERS, DEMO_ORDERS);
    return orders.filter(o => o.userId === userId);
  },

  getOrderById: async (id) => {
    const orders = getStoredItem(STORAGE_KEYS.ORDERS, DEMO_ORDERS);
    const order = orders.find(o => o.id === id);
    if (!order) throw new Error('Order not found');
    return order;
  },

  getSellerOrders: async (sellerId) => {
    const orders = getStoredItem(STORAGE_KEYS.ORDERS, DEMO_ORDERS);
    // Return orders containing products from this seller
    return orders.filter(o => o.items && o.items.some(item => item.sellerId === sellerId));
  },

  getAllOrders: async () => {
    return getStoredItem(STORAGE_KEYS.ORDERS, DEMO_ORDERS);
  },

  updateOrderStatus: async (orderId, newStatus, note) => {
    const orders = getStoredItem(STORAGE_KEYS.ORDERS, DEMO_ORDERS);
    const index = orders.findIndex(o => o.id === orderId);
    if (index === -1) throw new Error('Order not found');

    const order = orders[index];
    order.orderStatus = newStatus;

    // Update timeline steps
    const stepOrder = ['Order Placed', 'Payment Confirmed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
    const currentStepIndex = stepOrder.indexOf(newStatus);

    if (currentStepIndex !== -1) {
      order.timeline = order.timeline.map((step, idx) => {
        const stepIdxInSequence = stepOrder.indexOf(step.status);
        if (stepIdxInSequence <= currentStepIndex) {
          return {
            ...step,
            completed: true,
            timestamp: step.timestamp.includes('Expected') ? new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : step.timestamp,
            note: step.status === newStatus && note ? note : step.note
          };
        }
        return step;
      });
    }

    orders[index] = order;
    setStoredItem(STORAGE_KEYS.ORDERS, orders);
    return order;
  },

  validateCoupon: async (code, subtotal) => {
    const coupons = getStoredItem(STORAGE_KEYS.COUPONS, COUPONS);
    const coupon = coupons.find(c => c.code.toUpperCase() === code.trim().toUpperCase());

    if (!coupon) {
      throw new Error('Invalid coupon code.');
    }

    if (subtotal < coupon.minOrderAmount) {
      throw new Error(`This coupon requires a minimum cart value of ₹${coupon.minOrderAmount}.`);
    }

    let discountAmount = 0;
    if (coupon.discountType === 'percentage') {
      discountAmount = Math.round((subtotal * coupon.discountValue) / 100);
      if (coupon.maxDiscount && discountAmount > coupon.maxDiscount) {
        discountAmount = coupon.maxDiscount;
      }
    } else if (coupon.discountType === 'fixed') {
      discountAmount = coupon.discountValue;
    } else if (coupon.discountType === 'shipping') {
      discountAmount = 50; // Waives standard delivery fee
    }

    return {
      code: coupon.code,
      discountAmount,
      description: coupon.description
    };
  }
};
