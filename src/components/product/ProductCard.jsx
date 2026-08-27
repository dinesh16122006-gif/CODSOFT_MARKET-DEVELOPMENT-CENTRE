import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye, Check } from 'lucide-react';
import { formatINR } from '../../utils/formatters';
import { Rating } from '../common/Rating';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

export const ProductCard = ({ product, viewMode = 'grid' }) => {
  const { addToCart, cartItems } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const isFavorited = isInWishlist(product.id);
  const inCart = cartItems.some((item) => item.productId === product.id);
  const isOutOfStock = product.stock <= 0;

  const primaryImage = Array.isArray(product.images) && product.images.length > 0 
    ? product.images[0] 
    : (product.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80');

  if (viewMode === 'list') {
    return (
      <div className="group bg-white rounded-2xl p-4 border border-gray-100 shadow-subtle hover:shadow-premium hover:border-emerald-200 transition-all duration-300 flex flex-col sm:flex-row gap-5 items-center">
        {/* Thumbnail */}
        <div className="relative w-full sm:w-48 h-48 bg-gray-50 rounded-xl overflow-hidden shrink-0">
          <img
            src={primaryImage}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {product.discount > 0 && (
            <span className="absolute top-2.5 left-2.5 bg-rose-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-sm">
              {product.discount}% OFF
            </span>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 w-full flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md">
                {product.category}
              </span>
              <span className="text-xs text-gray-500">Sold by {product.sellerName}</span>
            </div>

            <Link
              to={`/product/${product.id}`}
              className="text-base font-bold text-gray-900 hover:text-emerald-600 transition line-clamp-1 mb-1.5"
            >
              {product.name}
            </Link>

            <p className="text-sm text-gray-500 line-clamp-2 mb-3">
              {product.description}
            </p>

            <Rating value={product.rating} numReviews={product.numReviews} size="sm" />
          </div>

          <div className="flex items-center justify-between pt-4 mt-2 border-t border-gray-100">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold text-gray-900">
                {formatINR(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-gray-400 line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleWishlist(product)}
                className={`p-2.5 rounded-xl border transition ${
                  isFavorited
                    ? 'bg-rose-50 border-rose-200 text-rose-500'
                    : 'bg-gray-50 border-gray-200 text-gray-500 hover:text-rose-500 hover:bg-white'
                }`}
                title={isFavorited ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart className={`w-4 h-4 ${isFavorited ? 'fill-rose-500' : ''}`} />
              </button>

              <button
                onClick={() => addToCart(product, 1)}
                disabled={isOutOfStock}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition shadow-sm ${
                  isOutOfStock
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : inCart
                    ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-600/20'
                }`}
              >
                {inCart ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                <span>{isOutOfStock ? 'Out of Stock' : inCart ? 'Added' : 'Add to Cart'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid View
  return (
    <div className="group bg-white rounded-2xl p-3.5 border border-gray-100 shadow-subtle hover:shadow-premium hover:border-emerald-200 transition-all duration-300 flex flex-col h-full relative">
      {/* Product Image Container */}
      <div className="relative w-full aspect-square bg-gray-50 rounded-xl overflow-hidden mb-3">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={primaryImage}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
          {product.discount > 0 && (
            <span className="bg-rose-500 text-white text-[11px] font-bold px-2 py-0.5 rounded-md shadow-sm">
              {product.discount}% OFF
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-emerald-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-md shadow-sm">
              NEW
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
          }}
          className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-md transition-all shadow-sm ${
            isFavorited
              ? 'bg-rose-500 text-white shadow-rose-500/30'
              : 'bg-white/80 text-gray-600 hover:bg-white hover:text-rose-500'
          }`}
          title={isFavorited ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-white' : ''}`} />
        </button>

        {/* Quick View Overlay Button */}
        <Link
          to={`/product/${product.id}`}
          className="absolute bottom-2.5 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-lg bg-gray-900/80 backdrop-blur-md text-white text-xs font-semibold flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Quick View</span>
        </Link>
      </div>

      {/* Product Details */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
            <span className="font-medium text-emerald-700 hover:underline">{product.category}</span>
            <span className="truncate max-w-[100px]">{product.sellerName}</span>
          </div>

          <Link
            to={`/product/${product.id}`}
            className="text-sm font-bold text-gray-900 hover:text-emerald-600 transition line-clamp-2 leading-snug mb-1.5"
            title={product.name}
          >
            {product.name}
          </Link>

          <Rating value={product.rating} numReviews={product.numReviews} size="xs" />
        </div>

        {/* Price & Action */}
        <div className="pt-3 mt-2 border-t border-gray-50 flex items-center justify-between">
          <div>
            <div className="text-base font-extrabold text-gray-900 leading-none">
              {formatINR(product.price)}
            </div>
            {product.originalPrice > product.price && (
              <div className="text-xs text-gray-400 line-through mt-0.5">
                {formatINR(product.originalPrice)}
              </div>
            )}
          </div>

          <button
            onClick={() => addToCart(product, 1)}
            disabled={isOutOfStock}
            className={`p-2.5 rounded-xl font-medium transition shadow-sm flex items-center justify-center ${
              isOutOfStock
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : inCart
                ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-600/20 active:scale-95'
            }`}
            title={isOutOfStock ? 'Out of Stock' : inCart ? 'Item in cart' : 'Add to Cart'}
          >
            {inCart ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};
