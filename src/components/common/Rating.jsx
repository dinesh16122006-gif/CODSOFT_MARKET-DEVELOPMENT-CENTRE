import React from 'react';
import { Star } from 'lucide-react';

export const Rating = ({
  value = 5,
  onChange,
  readonly = true,
  size = 'sm',
  showText = true,
  numReviews
}) => {
  const sizeClasses = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const currentSize = sizeClasses[size] || sizeClasses.sm;

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = star <= Math.floor(value);
          const isHalf = !isFilled && star === Math.ceil(value) && value % 1 >= 0.3;

          return (
            <button
              key={star}
              type="button"
              disabled={readonly}
              onClick={() => onChange && onChange(star)}
              className={`${readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110 transition-transform'} p-0.5`}
            >
              <Star
                className={`${currentSize} ${
                  isFilled || isHalf
                    ? 'text-amber-400 fill-amber-400'
                    : 'text-gray-200 fill-gray-100'
                }`}
              />
            </button>
          );
        })}
      </div>

      {showText && (
        <span className="text-xs font-semibold text-gray-700 ml-0.5">
          {Number(value).toFixed(1)}
          {numReviews !== undefined && (
            <span className="text-gray-400 font-normal ml-1">({numReviews})</span>
          )}
        </span>
      )}
    </div>
  );
};
