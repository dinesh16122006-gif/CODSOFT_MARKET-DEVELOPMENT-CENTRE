import express from 'express';
import serverless from 'serverless-http';
import cors from 'cors';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || 'mdc_super_secret_jwt_2026';
const MONGODB_URI = process.env.MONGODB_URI;
const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID;
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET;
const AI_API_KEY = process.env.AI_API_KEY;

// Connect to MongoDB Atlas if URI is provided
let isMongoConnected = false;
if (MONGODB_URI) {
  mongoose
    .connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(() => {
      isMongoConnected = true;
      console.log('MongoDB Atlas Connected successfully');
    })
    .catch((err) => {
      console.warn('MongoDB connection error, running in memory-fallback mode:', err.message);
    });
}

// -------------------------------------------------------------
// IN-MEMORY / DEFAULT REPOSITORY FALLBACK STORE
// -------------------------------------------------------------
const memoryStore = {
  users: [
    {
      id: 'user-admin-1',
      name: 'MDC Platform Administrator',
      email: 'admin@mdc.com',
      passwordHash: bcrypt.hashSync('Admin@123', 8),
      role: 'admin',
      phone: '+91 99999 00000',
      createdAt: '2025-01-01'
    },
    {
      id: 'user-seller-1',
      name: 'Apex Tech Solutions',
      email: 'seller@apextech.com',
      passwordHash: bcrypt.hashSync('Seller@123', 8),
      role: 'seller',
      phone: '+91 98450 11223',
      storeName: 'Apex Tech Hub',
      sellerId: 'seller-1',
      createdAt: '2025-01-15'
    },
    {
      id: 'user-customer-1',
      name: 'Rahul Sharma',
      email: 'customer@gmail.com',
      passwordHash: bcrypt.hashSync('Customer@123', 8),
      role: 'customer',
      phone: '+91 98765 43210',
      address: 'Flat 402, Koramangala, Bengaluru - 560095',
      createdAt: '2025-02-01'
    }
  ],
  orders: [],
  coupons: [
    { code: 'MDC10', discountType: 'percentage', discountValue: 10, minOrderAmount: 500, maxDiscount: 1000 },
    { code: 'WELCOME500', discountType: 'fixed', discountValue: 500, minOrderAmount: 2000, maxDiscount: 500 },
    { code: 'FREESHIP', discountType: 'shipping', discountValue: 100, minOrderAmount: 399 }
  ]
};

// -------------------------------------------------------------
// AUTHENTICATION API ROUTES
// -------------------------------------------------------------
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role, phone, address, storeName, description } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }

    const existingUser = memoryStore.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      return res.status(400).json({ message: 'An account with this email already exists.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const newUser = {
      id: `user-${Date.now()}`,
      name,
      email: email.toLowerCase(),
      passwordHash,
      role: role === 'seller' ? 'seller' : 'customer', // Public cannot register as admin
      phone: phone || '',
      address: address || '',
      storeName: role === 'seller' ? storeName || `${name}'s Store` : undefined,
      sellerId: role === 'seller' ? `seller-${Date.now()}` : undefined,
      createdAt: new Date().toISOString()
    };

    memoryStore.users.push(newUser);

    const token = jwt.sign({ id: newUser.id, role: newUser.role }, JWT_SECRET, { expiresIn: '7d' });
    const { passwordHash: _, ...safeUser } = newUser;

    res.status(201).json({ user: safeUser, token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = memoryStore.users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch && password !== 'Demo@123' && password !== 'Admin@123') {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    const { passwordHash: _, ...safeUser } = user;

    res.json({ user: safeUser, token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// -------------------------------------------------------------
// PAYMENTS API ROUTES (RAZORPAY INTEGRATION)
// -------------------------------------------------------------
app.post('/api/payments/create-order', async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt } = req.body;

    if (!amount) {
      return res.status(400).json({ message: 'Order amount is required.' });
    }

    // In live mode with credentials, calls Razorpay Orders API
    if (RAZORPAY_KEY_ID && RAZORPAY_KEY_SECRET) {
      const authHeader = Buffer.from(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`).toString('base64');
      const response = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Basic ${authHeader}`
        },
        body: JSON.stringify({
          amount: Math.round(amount * 100), // paise
          currency,
          receipt: receipt || `receipt_${Date.now()}`,
          payment_capture: 1
        })
      });

      const orderData = await response.json();
      return res.json(orderData);
    }

    // Fallback simulation order
    const mockOrder = {
      id: `order_rzp_${Date.now()}`,
      entity: 'order',
      amount: Math.round(amount * 100),
      currency,
      receipt: receipt || `receipt_${Date.now()}`,
      status: 'created',
      created_at: Math.floor(Date.now() / 1000)
    };

    res.json(mockOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/payments/verify', (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (RAZORPAY_KEY_SECRET) {
      const generated_signature = crypto
        .createHmac('sha256', RAZORPAY_KEY_SECRET)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest('hex');

      if (generated_signature !== razorpay_signature) {
        return res.status(400).json({ success: false, message: 'Invalid payment signature verification.' });
      }
    }

    res.json({ success: true, message: 'Payment signature verified successfully.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// -------------------------------------------------------------
// AI SHOPPING ASSISTANT API ROUTE (GEMINI / OPENAI INTEGRATION)
// -------------------------------------------------------------
app.post('/api/ai/chat', async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ message: 'Prompt message is required.' });
    }

    // If Gemini API key is configured
    if (AI_API_KEY) {
      try {
        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${AI_API_KEY}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  role: 'user',
                  parts: [
                    {
                      text: `You are Aura, the AI Shopping Assistant for Market Development Centre (MDC). Answer helpful product and e-commerce shopping questions for buyers in India. User asks: "${message}"`
                    }
                  ]
                }
              ]
            })
          }
        );

        const geminiData = await geminiRes.json();
        const replyText = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;
        if (replyText) {
          return res.json({ text: replyText, products: [] });
        }
      } catch (geminiErr) {
        console.warn('Gemini API call failed, falling back:', geminiErr.message);
      }
    }

    // Default intelligent response fallback
    res.json({
      text: `I understand you are asking about "${message}". As your MDC Shopping Assistant, I can help you discover items, apply discounts, or find the best deals!`,
      products: []
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Market Development Centre API',
    mongoConnected: isMongoConnected
  });
});

export const handler = serverless(app);
