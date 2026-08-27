import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  Truck, 
  Headphones, 
  Award, 
  Star,
  ChevronRight,
  Flame,
  CheckCircle2,
  Package
} from 'lucide-react';
import { productService } from '../../services/productService';
import { CATEGORIES, REVIEWS } from '../../utils/seedData';
import { ProductCard } from '../../components/product/ProductCard';
import { Rating } from '../../components/common/Rating';
import { formatINR } from '../../utils/formatters';

export const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [featured, trending, arrivals] = await Promise.all([
          productService.getFeaturedProducts(),
          productService.getTrendingProducts(),
          productService.getNewArrivals(),
        ]);
        setFeaturedProducts(featured.slice(0, 4));
        setTrendingProducts(trending.slice(0, 4));
        setNewArrivals(arrivals.slice(0, 4));
      } catch (err) {
        console.error('Error loading home data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadHomeData();
  }, []);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 text-white py-16 sm:py-24">
        {/* Background Glow Circles */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-40 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold text-emerald-300">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>India's Premier Multi-Vendor Marketplace</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                Discover Authentic Products, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300">
                  Direct From Verified Makers
                </span>
              </h1>

              <p className="text-gray-300 text-sm sm:text-base max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Connect with over 500+ certified sellers across electronics, fashion, handcrafted living, and direct-from-farm organic produce with secure Razorpay checkout.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/products"
                  className="flex items-center gap-2 px-7 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-gray-900 font-extrabold rounded-2xl shadow-xl shadow-emerald-500/25 transition transform hover:-translate-y-0.5"
                >
                  <span>Explore Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/seller"
                  className="flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl border border-white/20 backdrop-blur-md transition"
                >
                  <span>Start Selling on MDC</span>
                </Link>
              </div>

              {/* Quick Trust Perks */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-white/10 text-center lg:text-left">
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-white">30+</div>
                  <div className="text-xs text-gray-400">Curated Products</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-emerald-400">100%</div>
                  <div className="text-xs text-gray-400">Verified Sellers</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-amber-300">4.9 ★</div>
                  <div className="text-xs text-gray-400">Customer Rating</div>
                </div>
              </div>
            </div>

            {/* Right Card / Promo Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-sm rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-5 shadow-2xl space-y-4">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-800">
                  <img
                    src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80"
                    alt="Featured Laptop"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-rose-500 text-white text-xs font-extrabold px-2.5 py-1 rounded-lg">
                    HOT DEAL • 10% OFF
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-xs font-bold text-emerald-300">Deal of the Day</div>
                  <h3 className="font-bold text-white text-base truncate">
                    ApexBook Pro 15 - M3 Chip, 16GB RAM
                  </h3>
                  <div className="flex items-baseline gap-2 pt-1">
                    <span className="text-xl font-black text-white">₹89,999</span>
                    <span className="text-xs text-gray-400 line-through">₹99,999</span>
                  </div>
                </div>

                <Link
                  to="/product/prod-elec-1"
                  className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-500 hover:bg-emerald-400 text-gray-900 font-extrabold rounded-xl text-xs transition"
                >
                  <span>Grab Deal Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">
              Top Categories
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              Shop by Department
            </h2>
          </div>
          <Link
            to="/categories"
            className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 hover:underline"
          >
            <span>View All Categories</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {CATEGORIES.slice(0, 5).map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              className="group relative bg-white rounded-2xl p-4 border border-gray-100 shadow-subtle hover:shadow-premium hover:border-emerald-200 transition-all text-center flex flex-col items-center overflow-hidden"
            >
              <div className="w-20 h-20 rounded-2xl overflow-hidden mb-3 bg-gray-50 group-hover:scale-105 transition-transform duration-300">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-bold text-sm text-gray-900 group-hover:text-emerald-600 transition">
                {cat.name}
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">{cat.itemCount} items</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Deals & Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 uppercase tracking-wider mb-1">
              <Flame className="w-4 h-4" />
              <span>Handpicked For You</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              Featured Products
            </h2>
          </div>
          <Link
            to="/products"
            className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 hover:underline"
          >
            <span>Browse Full Store</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Mid Banner Promotional Offer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-teal-800 via-emerald-800 to-slate-900 text-white p-8 sm:p-12 overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-xl space-y-4">
            <span className="inline-block bg-amber-400 text-gray-900 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              Special Coupon: MDC10
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
              Save 10% on your complete basket with instant voucher discount
            </h2>
            <p className="text-sm text-emerald-100">
              Valid across all electronics, gourmet groceries, fashion, and artisanal handloom collections.
            </p>
            <div className="pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-emerald-900 font-extrabold text-xs sm:text-sm rounded-xl shadow-lg hover:bg-emerald-50 transition"
              >
                <span>Shop With Code MDC10</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">
              <TrendingUp className="w-4 h-4" />
              <span>Popular Right Now</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              Trending In Market
            </h2>
          </div>
          <Link
            to="/products"
            className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 hover:underline"
          >
            <span>View All</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Why Choose MDC */}
      <section className="bg-emerald-50/60 py-16 border-y border-emerald-100/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-2">
            The MDC Guarantee
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-12">
            Why Millions Trust Market Development Centre
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl p-6 border border-emerald-100 shadow-sm text-left space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-gray-900">100% Genuine Products</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Direct origin tracking from verified sellers, certified organic producers, and genuine brands.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-emerald-100 shadow-sm text-left space-y-3">
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-gray-900">Express Doorstep Shipping</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Live 6-step timeline tracking with fast delivery across 19,000+ pin codes in India.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-emerald-100 shadow-sm text-left space-y-3">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-gray-900">Razorpay Payment Shield</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Seamless and safe transactions with instant refunds and buyer dispute resolution.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-emerald-100 shadow-sm text-left space-y-3">
              <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                <Headphones className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-gray-900">AI Powered Shopping</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Chat with our AI Assistant anytime for personalized budget filtering and deal matching.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">
            Customer Feedback
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            Loved By Thousands of Happy Shoppers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.slice(0, 3).map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <Rating value={review.rating} size="sm" showText={false} />
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center">
                  {review.userName.charAt(0)}
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">{review.userName}</div>
                  <div className="text-[10px] text-emerald-600 font-semibold">{review.userRole}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
