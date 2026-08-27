import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import { PublicLayout } from './layouts/PublicLayout';
import { CustomerLayout } from './layouts/CustomerLayout';
import { SellerLayout } from './layouts/SellerLayout';
import { AdminLayout } from './layouts/AdminLayout';

// Common Components
import { ProtectedRoute } from './components/common/ProtectedRoute';

// Public Pages
import { Home } from './pages/public/Home';
import { Products } from './pages/public/Products';
import { ProductDetails } from './pages/public/ProductDetails';
import { Categories } from './pages/public/Categories';
import { Login } from './pages/public/Login';
import { Register } from './pages/public/Register';
import { Cart } from './pages/public/Cart';
import { Wishlist } from './pages/public/Wishlist';
import { Checkout } from './pages/public/Checkout';
import { OrderSuccess } from './pages/public/OrderSuccess';

// Customer Pages
import { CustomerDashboard } from './pages/customer/CustomerDashboard';
import { MyOrders } from './pages/customer/MyOrders';
import { CustomerOrderDetails } from './pages/customer/CustomerOrderDetails';
import { SavedAddresses } from './pages/customer/SavedAddresses';

// Seller Pages
import { SellerDashboard } from './pages/seller/SellerDashboard';
import { SellerProducts } from './pages/seller/SellerProducts';
import { AddEditProduct } from './pages/seller/AddEditProduct';
import { SellerOrders } from './pages/seller/SellerOrders';
import { SellerProfile } from './pages/seller/SellerProfile';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminUsers } from './pages/admin/AdminUsers';
import { AdminSellers } from './pages/admin/AdminSellers';
import { AdminProducts } from './pages/admin/AdminProducts';
import { AdminOrders } from './pages/admin/AdminOrders';
import { AdminPayments } from './pages/admin/AdminPayments';
import { AdminCoupons } from './pages/admin/AdminCoupons';

function App() {
  return (
    <Routes>
      {/* Public Storefront Routes with PublicLayout */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success/:id" element={<OrderSuccess />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Customer Portal (Nested inside CustomerLayout) */}
        <Route
          path="/customer"
          element={
            <ProtectedRoute allowedRoles={['customer', 'seller', 'admin']}>
              <CustomerLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<CustomerDashboard />} />
          <Route path="orders" element={<MyOrders />} />
          <Route path="orders/:id" element={<CustomerOrderDetails />} />
          <Route path="addresses" element={<SavedAddresses />} />
        </Route>
      </Route>

      {/* Seller Dashboard Routes */}
      <Route
        path="/seller"
        element={
          <ProtectedRoute allowedRoles={['seller', 'admin']}>
            <SellerLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<SellerDashboard />} />
        <Route path="products" element={<SellerProducts />} />
        <Route path="products/new" element={<AddEditProduct />} />
        <Route path="orders" element={<SellerOrders />} />
        <Route path="profile" element={<SellerProfile />} />
      </Route>

      {/* Admin Control Centre Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="sellers" element={<AdminSellers />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="payments" element={<AdminPayments />} />
        <Route path="coupons" element={<AdminCoupons />} />
      </Route>

      {/* Catch-all Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
