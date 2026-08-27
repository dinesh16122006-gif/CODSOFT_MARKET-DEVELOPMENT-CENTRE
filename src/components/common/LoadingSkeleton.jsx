import React from 'react';

export const ProductCardSkeleton = () => (
  <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm animate-pulse flex flex-col h-full">
    <div className="w-full h-48 bg-gray-200 rounded-xl mb-4" />
    <div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
    <div className="h-5 bg-gray-200 rounded w-3/4 mb-3" />
    <div className="h-4 bg-gray-200 rounded w-1/2 mb-4" />
    <div className="mt-auto flex items-center justify-between pt-2">
      <div className="h-6 bg-gray-200 rounded w-1/3" />
      <div className="h-9 bg-gray-200 rounded-xl w-24" />
    </div>
  </div>
);

export const ProductGridSkeleton = ({ count = 8 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <ProductCardSkeleton key={i} />
    ))}
  </div>
);

export const TableSkeleton = ({ rows = 5, cols = 4 }) => (
  <div className="w-full bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
    <div className="h-12 bg-gray-100 border-b border-gray-200" />
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-100">
        {Array.from({ length: cols }).map((_, j) => (
          <div key={j} className="h-4 bg-gray-200 rounded flex-1" />
        ))}
      </div>
    ))}
  </div>
);
