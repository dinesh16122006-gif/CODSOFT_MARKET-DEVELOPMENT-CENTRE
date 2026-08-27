import { PRODUCTS, SELLERS, DEMO_USERS, DEMO_ORDERS, COUPONS, REVIEWS } from './seedData';

const STORAGE_KEYS = {
  PRODUCTS: 'mdc_products_v1',
  SELLERS: 'mdc_sellers_v1',
  USERS: 'mdc_users_v1',
  ORDERS: 'mdc_orders_v1',
  COUPONS: 'mdc_coupons_v1',
  REVIEWS: 'mdc_reviews_v1',
  AUTH_USER: 'mdc_auth_user_v1',
  AUTH_TOKEN: 'mdc_auth_token_v1',
  CART: 'mdc_cart_v1',
  WISHLIST: 'mdc_wishlist_v1',
};

// Initialize localStorage with seed data if not present
export const initLocalStorage = () => {
  if (typeof window === 'undefined') return;

  if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(PRODUCTS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.SELLERS)) {
    localStorage.setItem(STORAGE_KEYS.SELLERS, JSON.stringify(SELLERS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEMO_USERS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(DEMO_ORDERS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.COUPONS)) {
    localStorage.setItem(STORAGE_KEYS.COUPONS, JSON.stringify(COUPONS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.REVIEWS)) {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(REVIEWS));
  }
};

export const getStoredItem = (key, fallback) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (err) {
    console.error(`Error reading ${key} from storage:`, err);
    return fallback;
  }
};

export const setStoredItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`Error writing ${key} to storage:`, err);
  }
};

export { STORAGE_KEYS };
