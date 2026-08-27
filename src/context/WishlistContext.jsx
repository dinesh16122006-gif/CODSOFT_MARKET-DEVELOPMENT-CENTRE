import React, { createContext, useContext, useState, useEffect } from 'react';
import { getStoredItem, setStoredItem, STORAGE_KEYS } from '../utils/storage';
import { useToast } from './ToastContext';

const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const { success, info } = useToast();

  useEffect(() => {
    const saved = getStoredItem(STORAGE_KEYS.WISHLIST, []);
    setWishlistItems(saved);
  }, []);

  const saveWishlist = (items) => {
    setWishlistItems(items);
    setStoredItem(STORAGE_KEYS.WISHLIST, items);
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some((item) => item.id === productId);
  };

  const toggleWishlist = (product) => {
    if (isInWishlist(product.id)) {
      const updated = wishlistItems.filter((item) => item.id !== product.id);
      saveWishlist(updated);
      info(`Removed "${product.name.slice(0, 24)}..." from your Wishlist.`);
    } else {
      const updated = [...wishlistItems, product];
      saveWishlist(updated);
      success(`Saved "${product.name.slice(0, 24)}..." to your Wishlist!`);
    }
  };

  const removeFromWishlist = (productId) => {
    const updated = wishlistItems.filter((item) => item.id !== productId);
    saveWishlist(updated);
    info('Removed from Wishlist.');
  };

  const moveToCart = (product, addToCart) => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        toggleWishlist,
        isInWishlist,
        removeFromWishlist,
        moveToCart,
        wishlistCount: wishlistItems.length,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within WishlistProvider');
  return context;
};
