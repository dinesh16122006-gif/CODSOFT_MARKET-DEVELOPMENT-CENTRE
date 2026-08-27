import { getStoredItem, STORAGE_KEYS } from '../utils/storage';
import { PRODUCTS } from '../utils/seedData';

export const aiService = {
  /**
   * Sends user prompt to the backend AI serverless function.
   * Gracefully executes local catalog semantic engine if backend is offline.
   */
  sendMessage: async (userMessage, chatHistory = []) => {
    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, history: chatHistory })
      });

      if (response.ok) {
        const data = await response.json();
        return data; // { text: "...", products: [...] }
      }
    } catch (e) {
      // Proceed to intelligent local reasoning engine
    }

    // Local Intelligent Reasoning Engine
    return parseUserIntentAndRespond(userMessage);
  }
};

/**
 * Intelligent Catalog Semantic Parser
 * Extracts price limits, categories, features, and comparative requests
 */
function parseUserIntentAndRespond(query) {
  const q = query.toLowerCase();
  const products = getStoredItem(STORAGE_KEYS.PRODUCTS, PRODUCTS);

  // 1. Extract Price Constraints (e.g., "under 50000", "below 1000", "under ₹60,000", "less than 2000")
  let maxBudget = null;
  const budgetMatch = q.match(/(?:under|below|less than|within|budget of)\s*(?:₹|rs\.?|inr)?\s*(\d+(?:,\d+)*(?:\.\d+)?)/i);
  if (budgetMatch) {
    maxBudget = parseInt(budgetMatch[1].replace(/,/g, ''), 10);
  }

  // 2. Identify Category or Keywords
  const matchedProducts = products.filter(p => {
    let matchesKeyword = false;
    const nameLower = p.name.toLowerCase();
    const descLower = p.description.toLowerCase();
    const catLower = p.category.toLowerCase();
    const tags = p.tags ? p.tags.map(t => t.toLowerCase()) : [];

    // Check query tokens
    const tokens = q.split(/\s+/).filter(t => t.length > 2);
    for (const token of tokens) {
      if (nameLower.includes(token) || catLower.includes(token) || descLower.includes(token) || tags.includes(token)) {
        matchesKeyword = true;
        break;
      }
    }

    if (!matchesKeyword && !q.includes('all') && !q.includes('recommend') && !q.includes('best') && !q.includes('deal')) {
      return false;
    }

    if (maxBudget !== null && p.price > maxBudget) {
      return false;
    }

    return true;
  });

  // 3. Formulate Contextual Response
  if (matchedProducts.length > 0) {
    const topMatches = matchedProducts.slice(0, 3);
    let replyText = `I found **${matchedProducts.length} product${matchedProducts.length > 1 ? 's' : ''}** matching your criteria`;
    if (maxBudget) {
      replyText += ` under **₹${maxBudget.toLocaleString('en-IN')}**`;
    }
    replyText += `:`;

    return {
      text: replyText,
      products: topMatches
    };
  }

  // 4. Fallback greetings & helpful suggestions
  if (q.includes('hi') || q.includes('hello') || q.includes('hey')) {
    return {
      text: "Hello! I am your **MDC AI Shopping Assistant**. I can help you discover products, compare features, find items within your budget, or recommend our best-selling deals. What are you looking for today?",
      suggestions: [
        "Laptops under ₹90,000 for programming",
        "Best ANC noise cancelling headphones",
        "Pure organic wild forest honey",
        "Show today's top deals"
      ]
    };
  }

  if (q.includes('shipping') || q.includes('delivery')) {
    return {
      text: "We offer **Free Doorstep Delivery** across India on all orders above ₹399! Use coupon code **FREESHIP** at checkout. Standard orders are delivered within 2-4 business days.",
      products: []
    };
  }

  if (q.includes('coupon') || q.includes('discount') || q.includes('deal') || q.includes('offer')) {
    return {
      text: "Here are today's active coupon codes:\n• **MDC10**: 10% Instant Discount on orders above ₹500\n• **WELCOME500**: Flat ₹500 OFF on purchases above ₹2,000\n• **FREESHIP**: Free shipping on orders above ₹399\n\nHere are some trending deals you might love:",
      products: products.filter(p => p.discount >= 30).slice(0, 3)
    };
  }

  // Generic fallback with popular products
  return {
    text: "I couldn't find an exact match for your query, but here are some of our most popular high-rated items on Market Development Centre:",
    products: products.filter(p => p.rating >= 4.8).slice(0, 3)
  };
}
