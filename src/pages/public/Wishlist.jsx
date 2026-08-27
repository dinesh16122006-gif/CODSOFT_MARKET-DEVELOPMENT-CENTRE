import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { formatINR } from '../../utils/formatters';
import { Rating } from '../../components/common/Rating';

export const Wishlist = () => {
  const { wishlistItems, removeFromWishlist, moveToCart } = useWishlist();
  const { addToCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="max-w-md mx-auto bg-white rounded-3xl p-10 border border-gray-100 shadow-sm space-y-5">
          <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Your Wishlist is Empty</h2>
          <p className="text-xs sm:text-sm text-gray-500">
            Save items you love here to easily purchase them later or track price drops.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-xl transition shadow-md shadow-emerald-600/20"
          >
            <span>Explore Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex items-center justify-between pb-4 border-b border-gray-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            My Wishlist
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            {wishlistItems.length} saved item{wishlistItems.length > 1 ? 's' : ''}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {wishlistItems.map((product) => (
          <div
            key={product.id}
            className="group bg-white rounded-2xl p-4 border border-gray-100 shadow-subtle hover:shadow-premium transition flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-50 mb-3">
                <Link to={`/product/${product.id}`}>
                  <img
                    src={Array.isArray(product.images) ? product.images[0] : product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </Link>
                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="absolute top-2.5 right-2.5 p-2 bg-white/90 hover:bg-rose-50 text-gray-500 hover:text-rose-600 rounded-full shadow-sm transition"
                  title="Remove from wishlist"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="text-xs font-semibold text-emerald-700 mb-1">{product.category}</div>
              <Link
                to={`/product/${product.id}`}
                className="font-bold text-xs sm:text-sm text-gray-900 hover:text-emerald-600 line-clamp-2 leading-snug mb-2"
              >
                {product.name}
              </Link>
              <Rating value={product.rating} numReviews={product.numReviews} size="xs" />
            </div>

            <div className="pt-4 mt-2 border-t border-gray-50 space-y-2">
              <div className="text-base font-black text-gray-900">
                {formatINR(product.price)}
              </div>

              <button
                onClick={() => moveToCart(product, addToCart)}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Move to Cart</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
