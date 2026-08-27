import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { getStoredItem, setStoredItem, STORAGE_KEYS } from '../utils/storage';
import { orderService } from '../services/orderService';
import { useToast } from './ToastContext';

const CartContext = createContext(null);

const FREE_SHIPPING_THRESHOLD = 399;
const STANDARD_SHIPPING_FEE = 50;

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const { success, info, error } = useToast();

  useEffect(() => {
    const savedCart = getStoredItem(STORAGE_KEYS.CART, []);
    setCartItems(savedCart);
  }, []);

  const saveCart = (items) => {
    setCartItems(items);
    setStoredItem(STORAGE_KEYS.CART, items);
  };

  const addToCart = (product, quantity = 1) => {
    const existingIndex = cartItems.findIndex((item) => item.productId === product.id);
    let updated;

    if (existingIndex !== -1) {
      updated = [...cartItems];
      const newQty = updated[existingIndex].quantity + quantity;
      if (newQty > (product.stock || 99)) {
        error(`Only ${product.stock} items available in stock.`);
        return;
      }
      updated[existingIndex].quantity = newQty;
      success(`Updated ${product.name} quantity in cart.`);
    } else {
      const newItem = {
        productId: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice || product.price,
        discount: product.discount || 0,
        quantity,
        image: Array.isArray(product.images) && product.images.length > 0 ? product.images[0] : (product.image || ''),
        sellerId: product.sellerId,
        sellerName: product.sellerName,
        category: product.category,
        stock: product.stock
      };
      updated = [...cartItems, newItem];
      success(`Added "${product.name.slice(0, 32)}..." to your cart.`);
    }

    saveCart(updated);
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const updated = cartItems.map((item) => {
      if (item.productId === productId) {
        if (item.stock && quantity > item.stock) {
          error(`Cannot exceed available stock of ${item.stock}.`);
          return item;
        }
        return { ...item, quantity };
      }
      return item;
    });
    saveCart(updated);
  };

  const removeFromCart = (productId) => {
    const item = cartItems.find((i) => i.productId === productId);
    const updated = cartItems.filter((i) => i.productId !== productId);
    saveCart(updated);
    if (item) {
      info(`Removed "${item.name.slice(0, 24)}..." from cart.`);
    }
  };

  const clearCart = () => {
    saveCart([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = async (couponCode) => {
    if (!couponCode) return;
    try {
      const result = await orderService.validateCoupon(couponCode, subtotal);
      setAppliedCoupon(result);
      success(`Coupon "${result.code}" applied! You saved ₹${result.discountAmount}.`);
      return result;
    } catch (err) {
      error(err.message || 'Invalid coupon code.');
      throw err;
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    info('Coupon removed.');
  };

  // Calculations
  const subtotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]);

  const discount = useMemo(() => {
    if (!appliedCoupon) return 0;
    return appliedCoupon.discountAmount || 0;
  }, [appliedCoupon]);

  const deliveryCharge = useMemo(() => {
    if (cartItems.length === 0) return 0;
    if (subtotal >= FREE_SHIPPING_THRESHOLD || appliedCoupon?.code === 'FREESHIP') {
      return 0;
    }
    return STANDARD_SHIPPING_FEE;
  }, [cartItems.length, subtotal, appliedCoupon]);

  const total = useMemo(() => {
    const rawTotal = subtotal - discount + deliveryCharge;
    return Math.max(0, rawTotal);
  }, [subtotal, discount, deliveryCharge]);

  const itemCount = useMemo(() => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  }, [cartItems]);

  const freeShippingProgress = useMemo(() => {
    if (subtotal >= FREE_SHIPPING_THRESHOLD) return 100;
    return Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  }, [subtotal]);

  const amountNeededForFreeShipping = useMemo(() => {
    return Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  }, [subtotal]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        applyCoupon,
        removeCoupon,
        appliedCoupon,
        subtotal,
        discount,
        deliveryCharge,
        total,
        itemCount,
        freeShippingProgress,
        amountNeededForFreeShipping,
        FREE_SHIPPING_THRESHOLD,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};
