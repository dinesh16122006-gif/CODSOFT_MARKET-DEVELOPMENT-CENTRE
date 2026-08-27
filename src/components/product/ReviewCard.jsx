import React from 'react';
import { Rating } from '../common/Rating';
import { ShieldCheck, User } from 'lucide-react';
import { formatDate } from '../../utils/formatters';

export const ReviewCard = ({ review }) => {
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm transition hover:border-gray-200">
      <div className="flex items-center justify-between gap-4 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm">
            {review.userName ? review.userName.charAt(0).toUpperCase() : <User className="w-5 h-5" />}
          </div>
          <div>
            <div className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
              <span>{review.userName}</span>
              {review.userRole === 'Verified Buyer' && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" />
                  Verified Buyer
                </span>
              )}
            </div>
            <div className="text-xs text-gray-400 mt-0.5">
              {formatDate(review.date)}
            </div>
          </div>
        </div>

        <Rating value={review.rating} size="sm" showText={false} />
      </div>

      <p className="text-gray-700 text-sm leading-relaxed pl-13">
        {review.comment}
      </p>
    </div>
  );
};
