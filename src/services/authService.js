import { getStoredItem, setStoredItem, STORAGE_KEYS } from '../utils/storage';
import { DEMO_USERS } from '../utils/seedData';

export const authService = {
  login: async (email, password, preferredRole) => {
    // In production, hits POST /api/auth/login
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role: preferredRole })
      });
      if (res.ok) {
        const data = await res.json();
        setStoredItem(STORAGE_KEYS.AUTH_USER, data.user);
        setStoredItem(STORAGE_KEYS.AUTH_TOKEN, data.token);
        return data;
      }
    } catch (e) {
      // Fallback local mode
    }

    // Local fallback handler
    const users = getStoredItem(STORAGE_KEYS.USERS, DEMO_USERS);
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      throw new Error('User not found. Please check your email or register a new account.');
    }

    // In demo mode accept standard demo credentials or any matching role
    const token = `mdc_jwt_mock_${Date.now()}_${user.id}`;
    setStoredItem(STORAGE_KEYS.AUTH_USER, user);
    setStoredItem(STORAGE_KEYS.AUTH_TOKEN, token);

    return { user, token };
  },

  register: async (userData) => {
    // In production, hits POST /api/auth/register
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      if (res.ok) {
        const data = await res.json();
        setStoredItem(STORAGE_KEYS.AUTH_USER, data.user);
        setStoredItem(STORAGE_KEYS.AUTH_TOKEN, data.token);
        return data;
      }
    } catch (e) {
      // Fallback local mode
    }

    const users = getStoredItem(STORAGE_KEYS.USERS, DEMO_USERS);
    const existing = users.find(u => u.email.toLowerCase() === userData.email.toLowerCase());
    if (existing) {
      throw new Error('An account with this email already exists.');
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      role: userData.role || 'customer',
      phone: userData.phone || '',
      address: userData.address || '',
      createdAt: new Date().toISOString()
    };

    if (userData.role === 'seller') {
      newUser.storeName = userData.storeName || `${userData.name}'s Store`;
      newUser.sellerId = `seller-${Date.now()}`;

      // Also add to sellers registry
      const sellers = getStoredItem(STORAGE_KEYS.SELLERS, []);
      sellers.push({
        id: newUser.sellerId,
        userId: newUser.id,
        storeName: newUser.storeName,
        email: newUser.email,
        phone: newUser.phone,
        status: 'approved', // Auto-approved for smooth demo experience
        rating: 5.0,
        totalSales: 0,
        totalOrders: 0,
        description: userData.description || 'Verified Seller on Market Development Centre.',
        image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=400&q=80',
        joinedDate: new Date().toISOString().split('T')[0]
      });
      setStoredItem(STORAGE_KEYS.SELLERS, sellers);
    }

    users.push(newUser);
    setStoredItem(STORAGE_KEYS.USERS, users);

    const token = `mdc_jwt_mock_${Date.now()}_${newUser.id}`;
    setStoredItem(STORAGE_KEYS.AUTH_USER, newUser);
    setStoredItem(STORAGE_KEYS.AUTH_TOKEN, token);

    return { user: newUser, token };
  },

  getCurrentUser: () => {
    return getStoredItem(STORAGE_KEYS.AUTH_USER, null);
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  },

  updateProfile: async (userId, updatedFields) => {
    const users = getStoredItem(STORAGE_KEYS.USERS, DEMO_USERS);
    const index = users.findIndex(u => u.id === userId);
    if (index !== -1) {
      users[index] = { ...users[index], ...updatedFields };
      setStoredItem(STORAGE_KEYS.USERS, users);
      setStoredItem(STORAGE_KEYS.AUTH_USER, users[index]);
      return users[index];
    }
    throw new Error('User not found');
  }
};
