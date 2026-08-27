# 🛒 Market Development Centre (MDC)
### Full-Stack Multi-Vendor E-Commerce Web Application & Serverless Platform

[![Netlify Status](https://api.netlify.com/api/v1/badges/your-badge/deploy-status)](https://app.netlify.com)
[![React](https://img.shields.io/badge/React-18.3-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF.svg)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC.svg)](https://tailwindcss.com/)
[![Razorpay](https://img.shields.io/badge/Payments-Razorpay-0C2340.svg)](https://razorpay.com/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB%20Atlas-47A248.svg)](https://www.mongodb.com/atlas)

A complete, modern, production-ready full-stack e-commerce marketplace called **"Market Development Centre (MDC)"**. Designed with dedicated interfaces for **Customers**, **Sellers**, and **Platform Administrators**, featuring **Razorpay Payment Integration**, a **Floating AI Shopping Assistant**, and **Live 6-Stage Order Timeline Tracking**.

---

## 🌟 Key Features

### 🛍️ Public Storefront & Buyer Experience
- **Dynamic Homepage**: Hero promotional banners, category cards, featured deals, trending products, new arrivals, and customer reviews.
- **Advanced Catalog & Filters**: Instant multi-keyword search, category multi-select, price range filter, star rating filter, in-stock only filter, and sorting (Price Low/High, Rating, Newest, Discount).
- **Product Details**: Multi-image thumbnail gallery, verified customer review score, stock indicators, quantity stepper, specifications table, and "You May Also Like" recommendation engine.
- **Cart & Coupon System**: Instant quantity updates, free shipping progress bar, promo code validation with instant discount calculation (`MDC10`, `WELCOME500`, `FREESHIP`).
- **Wishlist**: One-click add/remove, persistent across sessions, and one-click "Move to Cart".
- **Checkout & Razorpay**: Multi-step checkout with saved address selector, coupon summary, and 256-bit encrypted Razorpay payment gateway integration.
- **Order Success**: Festive confetti celebration, unique reference ID, and direct tracking link.

### 👤 Customer Dashboard
- **Profile Overview**: Order count, wishlist items, saved addresses, and recent order card.
- **My Orders**: Complete order history with status filters and search.
- **Visual Order Tracking Timeline**: 6-stage real-time timeline:
  $$\text{Order Placed} \rightarrow \text{Payment Confirmed} \rightarrow \text{Processing} \rightarrow \text{Shipped} \rightarrow \text{Out for Delivery} \rightarrow \text{Delivered}$$
- **Saved Addresses Manager**: Add, edit, delete, and set default shipping addresses.

### 🏪 Seller Dashboard (Merchant Hub)
- **Seller Analytics**: Total revenue, total orders, active catalog count, low stock warnings, and interactive weekly sales area chart.
- **Inventory Management**: Product catalog table with inline stock editor, search, view public listing, and delete.
- **Add/Edit Product**: Product title, category selector (9 categories), price, MRP, discount, image upload/URL preview, description, and dynamic key-value specifications editor.
- **Order Fulfillment**: Line-item fulfillment list, customer delivery address preview, carrier tracking note/AWB number input, and status updates (Processing $\rightarrow$ Shipped $\rightarrow$ Delivered).
- **Store Settings**: Store brand name, contact person, email, phone, logo, bio, and warehouse dispatch address.

### 🛡️ Administrator Control Panel
- **Executive Intelligence**: Platform GMV metrics, monthly revenue trends chart, category sales breakdown donut chart, and best-selling products leaderboard.
- **User Management**: Registered users directory, search, role filters (Customer, Seller, Admin), and account activation/deactivation toggles.
- **Sellers Directory**: Merchant KYC verification, store approval, rejection, and suspension controls.
- **Product Moderation**: Global catalog oversight, feature/unfeature items for homepage promotion, and listing deletion.
- **Master Orders Ledger**: Full audit trail of marketplace orders with printable invoice modal.
- **Razorpay Transactions Log**: Live payment verification records, transaction IDs, payment methods, and captured amounts.
- **Coupon Manager**: Create custom coupon codes with percentage or flat discounts, min order spend, and expiry dates.

### 🤖 AI Shopping Assistant ("Aura")
- Floating interactive chat assistant located at the bottom-right corner.
- Natural language query understanding:
  - Budget filtering: *"Show me laptops under ₹90,000 for programming"*
  - Category suggestions: *"Find pure raw wild forest honey"*
  - Offer lookups: *"What are today's active coupon codes?"*
- Directly renders interactive product cards inside chat with "Add to Cart" and "Quick View" actions.
- Connectable to Google Gemini / OpenAI via server-side environment variables with zero frontend key leakage.

---

## 🔑 Demo Login Credentials

For quick evaluation, click the **One-Click Demo Credentials** buttons on the Login page or use:

| Role | Email | Password | Access Rights |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@mdc.com` | `Admin@123` | Full control panel, user moderation, analytics, orders ledger |
| **Seller 1** | `seller@apextech.com` | `Seller@123` | Apex Tech Hub store, inventory, fulfillment, revenue charts |
| **Seller 2** | `seller@greenharvest.com` | `Seller@123` | GreenHarvest Organics store, organic produce inventory |
| **Customer** | `customer@gmail.com` | `Customer@123` | Order history, live tracking, wishlist, saved addresses |

---

## 📁 Project Structure

```
market-development-centre/
│
├── netlify/
│   └── functions/
│       └── api.js                   # Serverless Express API (Auth, Orders, Payments, AI, Admin)
│
├── public/
│   ├── favicon.svg                  # Brand favicon
│   └── vite.svg
│
├── src/
│   ├── components/
│   │   ├── ai/
│   │   │   └── AIAssistant.jsx      # Floating AI shopping chatbot
│   │   ├── cart/
│   │   │   ├── CartItem.jsx         # Cart line item with stepper
│   │   │   └── CouponBox.jsx        # Promo code validator & chips
│   │   ├── common/
│   │   │   ├── Footer.jsx           # Multi-column footer
│   │   │   ├── LoadingSkeleton.jsx  # Card & table placeholders
│   │   │   ├── Modal.jsx            # Reusable modal dialog
│   │   │   ├── Navbar.jsx           # Header with search & role shortcuts
│   │   │   ├── Pagination.jsx       # Pagination component
│   │   │   ├── ProtectedRoute.jsx   # Role-based route guard
│   │   │   └── Rating.jsx           # Star rating component
│   │   ├── dashboard/
│   │   │   ├── AdminSidebar.jsx     # Admin navigation
│   │   │   └── SellerSidebar.jsx    # Seller navigation
│   │   ├── order/
│   │   │   ├── OrderReceipt.jsx     # Printable invoice
│   │   │   └── OrderTimeline.jsx    # 6-step visual order tracker
│   │   └── product/
│   │       ├── ProductCard.jsx      # Product card with badges & wishlist
│   │       ├── ProductGrid.jsx      # Responsive grid with list/grid toggle
│   │       ├── ReviewCard.jsx       # Verified buyer review card
│   │       └── SearchBar.jsx        # Search with auto-suggestions
│   │
│   ├── context/
│   │   ├── AuthContext.jsx          # User state, JWT, demo role switcher
│   │   ├── CartContext.jsx          # Cart state, subtotal, free shipping
│   │   ├── ToastContext.jsx         # Global notifications
│   │   └── WishlistContext.jsx      # User wishlist
│   │
│   ├── layouts/
│   │   ├── AdminLayout.jsx          # Admin shell
│   │   ├── CustomerLayout.jsx       # Customer portal shell
│   │   ├── PublicLayout.jsx         # Storefront shell
│   │   └── SellerLayout.jsx         # Seller portal shell
│   │
│   ├── pages/
│   │   ├── admin/                   # Admin pages (Dashboard, Users, Sellers, Products, Orders, Payments, Coupons)
│   │   ├── customer/                # Customer pages (Dashboard, MyOrders, OrderDetails, SavedAddresses)
│   │   ├── public/                  # Storefront pages (Home, Products, ProductDetails, Categories, Cart, Wishlist, Checkout, Success, Login, Register)
│   │   └── seller/                  # Seller pages (Dashboard, Products, AddEditProduct, Orders, Profile)
│   │
│   ├── services/
│   │   ├── aiService.js             # AI Assistant query engine
│   │   ├── api.js                   # API client
│   │   ├── authService.js           # Authentication endpoints
│   │   ├── orderService.js          # Order & tracking services
│   │   ├── paymentService.js        # Razorpay integration service
│   │   └── productService.js        # Catalog & filter services
│   │
│   ├── utils/
│   │   ├── formatters.js            # Currency (₹ INR), date, status helpers
│   │   ├── seedData.js              # 32+ Rich products, 5 sellers, demo users
│   │   └── storage.js               # Client persistence & offline synchronization
│   │
│   ├── App.jsx                      # Route definitions
│   ├── index.css                    # Tailwind CSS directives
│   └── main.jsx                     # Application entry point
│
├── .env.example                     # Environment variables template
├── netlify.toml                     # Netlify serverless & SPA redirect configuration
├── package.json                     # Dependencies & scripts
└── vite.config.js                   # Vite configuration
```

---

## 💻 Local Development Setup

### Prerequisites
- Node.js (v18.x, v20.x, or v22.x)
- npm or yarn

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy the example environment template:
```bash
cp .env.example .env
```

### 3. Run Development Server
```bash
npm run dev
```
Open **http://localhost:3000** in your browser to view the application.

### 4. Build for Production
```bash
npm run build
```

---

## 🚀 Deploying to Netlify

The application is pre-configured for seamless 1-click deployment on **Netlify** with built-in SPA redirects and serverless API routing in `netlify.toml`.

### Step-by-Step Deployment:
1. **Push your code to GitHub / GitLab / Bitbucket**.
2. **Log in to Netlify** ([netlify.com](https://www.netlify.com)) and click **"Add new site" > "Import an existing project"**.
3. Select your repository.
4. Netlify will automatically detect the settings from `netlify.toml`:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Functions directory**: `netlify/functions`
5. **Add Environment Variables** under **Site settings > Environment variables**:

| Variable Name | Description | Example Value |
| :--- | :--- | :--- |
| `MONGODB_URI` | MongoDB Atlas Connection String | `mongodb+srv://user:pass@cluster0.mongodb.net/mdc` |
| `JWT_SECRET` | Secret token encryption key | `your_long_random_jwt_secret_key` |
| `RAZORPAY_KEY_ID` | Razorpay Key ID | `rzp_live_your_key_id` |
| `RAZORPAY_KEY_SECRET` | Razorpay Secret Key | `your_razorpay_secret_key` |
| `VITE_RAZORPAY_KEY_ID`| Frontend Razorpay Key ID | `rzp_live_your_key_id` |
| `CLOUDINARY_CLOUD_NAME`| Cloudinary Cloud Name | `your_cloud_name` |
| `CLOUDINARY_API_KEY` | Cloudinary API Key | `your_api_key` |
| `CLOUDINARY_API_SECRET`| Cloudinary API Secret | `your_api_secret` |
| `AI_API_KEY` | Google Gemini API Key | `AIzaSy...` |

6. Click **Deploy Site**.
7. Test all routes (`/products`, `/cart`, `/checkout`, `/seller`, `/admin`) - SPA redirect rules in `netlify.toml` ensure page refreshes never return 404.

---

## 🔒 Security Best Practices Implemented
- **Server-Side Payment Verification**: Razorpay HMAC-SHA256 signatures are verified server-side. Secret keys are never exposed in frontend code.
- **Protected Routes**: Granular role-based route guards ensure only authenticated sellers/administrators can access restricted portals.
- **Password Hashing**: User passwords are encrypted with bcryptjs.
- **Environment Isolation**: Sensitive keys are loaded exclusively through serverless functions.

---

## 📄 License
© 2026 **Market Development Centre (MDC)**. All Rights Reserved.
