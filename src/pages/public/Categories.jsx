import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../utils/seedData';
import { ArrowRight, Layers } from 'lucide-react';

export const Categories = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold">
          <Layers className="w-3.5 h-3.5 text-emerald-600" />
          <span>Complete Department Directory</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
          Explore All Categories
        </h1>
        <p className="text-sm text-gray-500">
          Browse through verified merchants across 9 distinct industry departments
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            to={`/products?category=${encodeURIComponent(cat.name)}`}
            className="group bg-white rounded-3xl p-6 border border-gray-100 shadow-subtle hover:shadow-premium hover:border-emerald-200 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-gray-50 mb-4">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-emerald-800 font-extrabold text-xs px-2.5 py-1 rounded-lg shadow-sm">
                  {cat.itemCount} Items
                </span>
              </div>

              <h3 className="text-lg font-bold text-gray-900 group-hover:text-emerald-600 transition mb-1">
                {cat.name}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                {cat.description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-50 text-xs font-bold text-emerald-600 group-hover:text-emerald-700">
              <span>Browse Catalog</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
