import { getStoredItem, setStoredItem, STORAGE_KEYS } from '../utils/storage';
import { PRODUCTS, CATEGORIES, REVIEWS } from '../utils/seedData';

export const productService = {
  getProducts: async (filters = {}) => {
    let products = getStoredItem(STORAGE_KEYS.PRODUCTS, PRODUCTS);

    // Apply Filters
    if (filters.category && filters.category !== 'all') {
      const catLower = filters.category.toLowerCase();
      products = products.filter(p => p.category.toLowerCase() === catLower);
    }

    if (filters.search) {
      const q = filters.search.toLowerCase().trim();
      products = products.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.tags && p.tags.some(t => t.toLowerCase().includes(q))) ||
        (p.sellerName && p.sellerName.toLowerCase().includes(q))
      );
    }

    if (filters.minPrice !== undefined && filters.minPrice !== '') {
      products = products.filter(p => p.price >= Number(filters.minPrice));
    }

    if (filters.maxPrice !== undefined && filters.maxPrice !== '') {
      products = products.filter(p => p.price <= Number(filters.maxPrice));
    }

    if (filters.rating !== undefined && filters.rating > 0) {
      products = products.filter(p => p.rating >= Number(filters.rating));
    }

    if (filters.inStock) {
      products = products.filter(p => p.stock > 0);
    }

    if (filters.sellerId) {
      products = products.filter(p => p.sellerId === filters.sellerId);
    }

    // Apply Sorting
    if (filters.sort) {
      switch (filters.sort) {
        case 'price-low':
          products.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          products.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          products.sort((a, b) => b.rating - a.rating);
          break;
        case 'newest':
          products.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
          break;
        case 'discount':
          products.sort((a, b) => b.discount - a.discount);
          break;
        default:
          break;
      }
    }

    return products;
  },

  getProductById: async (id) => {
    const products = getStoredItem(STORAGE_KEYS.PRODUCTS, PRODUCTS);
    const product = products.find(p => p.id === id);
    if (!product) throw new Error('Product not found');
    return product;
  },

  getFeaturedProducts: async () => {
    const products = getStoredItem(STORAGE_KEYS.PRODUCTS, PRODUCTS);
    return products.filter(p => p.isFeatured);
  },

  getTrendingProducts: async () => {
    const products = getStoredItem(STORAGE_KEYS.PRODUCTS, PRODUCTS);
    return products.filter(p => p.isTrending);
  },

  getNewArrivals: async () => {
    const products = getStoredItem(STORAGE_KEYS.PRODUCTS, PRODUCTS);
    return products.filter(p => p.isNewArrival);
  },

  getRecommendations: async ({ category, excludeId, limit = 4 }) => {
    const products = getStoredItem(STORAGE_KEYS.PRODUCTS, PRODUCTS);
    let recs = products.filter(p => p.id !== excludeId);
    if (category) {
      const sameCategory = recs.filter(p => p.category.toLowerCase() === category.toLowerCase());
      if (sameCategory.length >= limit) {
        return sameCategory.slice(0, limit);
      }
      recs = [...sameCategory, ...recs.filter(p => p.category.toLowerCase() !== category.toLowerCase())];
    }
    return recs.slice(0, limit);
  },

  createProduct: async (productData) => {
    const products = getStoredItem(STORAGE_KEYS.PRODUCTS, PRODUCTS);
    const newProduct = {
      id: `prod-${Date.now()}`,
      name: productData.name,
      category: productData.category,
      sellerId: productData.sellerId || 'seller-1',
      sellerName: productData.sellerName || 'Apex Tech Hub',
      price: Number(productData.price),
      originalPrice: Number(productData.originalPrice || productData.price),
      discount: Number(productData.discount || 0),
      stock: Number(productData.stock || 10),
      rating: 5.0,
      numReviews: 0,
      images: Array.isArray(productData.images) && productData.images.length > 0
        ? productData.images
        : [productData.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'],
      description: productData.description || '',
      specifications: productData.specifications || {},
      isFeatured: Boolean(productData.isFeatured),
      isTrending: Boolean(productData.isTrending),
      isNewArrival: true,
      tags: productData.tags || [productData.category.toLowerCase()],
      createdAt: new Date().toISOString()
    };

    products.unshift(newProduct);
    setStoredItem(STORAGE_KEYS.PRODUCTS, products);
    return newProduct;
  },

  updateProduct: async (id, updatedFields) => {
    const products = getStoredItem(STORAGE_KEYS.PRODUCTS, PRODUCTS);
    const index = products.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Product not found');

    products[index] = {
      ...products[index],
      ...updatedFields,
      price: updatedFields.price !== undefined ? Number(updatedFields.price) : products[index].price,
      stock: updatedFields.stock !== undefined ? Number(updatedFields.stock) : products[index].stock,
      discount: updatedFields.discount !== undefined ? Number(updatedFields.discount) : products[index].discount,
    };

    setStoredItem(STORAGE_KEYS.PRODUCTS, products);
    return products[index];
  },

  deleteProduct: async (id) => {
    const products = getStoredItem(STORAGE_KEYS.PRODUCTS, PRODUCTS);
    const filtered = products.filter(p => p.id !== id);
    setStoredItem(STORAGE_KEYS.PRODUCTS, filtered);
    return { success: true, id };
  },

  getProductReviews: async (productId) => {
    const reviews = getStoredItem(STORAGE_KEYS.REVIEWS, REVIEWS);
    return reviews.filter(r => r.productId === productId);
  },

  addReview: async (productId, reviewData) => {
    const reviews = getStoredItem(STORAGE_KEYS.REVIEWS, REVIEWS);
    const newReview = {
      id: `rev-${Date.now()}`,
      productId,
      userId: reviewData.userId,
      userName: reviewData.userName || 'Verified Buyer',
      userRole: 'Verified Buyer',
      rating: Number(reviewData.rating),
      comment: reviewData.comment,
      date: new Date().toISOString().split('T')[0]
    };
    reviews.unshift(newReview);
    setStoredItem(STORAGE_KEYS.REVIEWS, reviews);

    // Update product rating and numReviews
    const products = getStoredItem(STORAGE_KEYS.PRODUCTS, PRODUCTS);
    const prodIndex = products.findIndex(p => p.id === productId);
    if (prodIndex !== -1) {
      const prodReviews = reviews.filter(r => r.productId === productId);
      const avg = prodReviews.reduce((acc, r) => acc + r.rating, 0) / prodReviews.length;
      products[prodIndex].rating = parseFloat(avg.toFixed(1));
      products[prodIndex].numReviews = prodReviews.length;
      setStoredItem(STORAGE_KEYS.PRODUCTS, products);
    }

    return newReview;
  },

  getCategories: () => {
    return CATEGORIES;
  }
};
