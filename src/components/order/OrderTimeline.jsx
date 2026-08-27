import React from 'react';
import { CheckCircle2, Clock, Truck, Package, ShieldCheck, Home } from 'lucide-react';

const STATUS_ICONS = {
  'Order Placed': Package,
  'Payment Confirmed': ShieldCheck,
  'Processing': Clock,
  'Shipped': Truck,
  'Out for Delivery': Truck,
  'Delivered': Home,
};

export const OrderTimeline = ({ timeline = [], currentStatus = 'Order Placed' }) => {
  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Live Order Tracking</h3>
          <p className="text-xs text-gray-500 mt-0.5">Real-time status updates from dispatch to doorstep</p>
        </div>
        <span className="text-xs font-extrabold uppercase px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full border border-emerald-200">
          Current: {currentStatus}
        </span>
      </div>

      <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-gray-200">
        {timeline.map((step, index) => {
          const isCompleted = step.completed;
          const isCurrent = step.status.toLowerCase() === currentStatus.toLowerCase();
          const Icon = STATUS_ICONS[step.status] || Package;

          return (
            <div key={index} className="relative flex items-start group">
              {/* Step indicator dot / icon */}
              <div
                className={`absolute -left-6 sm:-left-8 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all ${
                  isCompleted
                    ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                    : isCurrent
                    ? 'bg-amber-500 text-white ring-4 ring-amber-100 animate-pulse'
                    : 'bg-gray-100 text-gray-400 border border-gray-200'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                ) : (
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                )}
              </div>

              {/* Step Content */}
              <div className="pl-3 sm:pl-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                  <h4
                    className={`text-sm font-bold ${
                      isCompleted ? 'text-gray-900' : isCurrent ? 'text-amber-700' : 'text-gray-400'
                    }`}
                  >
                    {step.status}
                  </h4>
                  {step.timestamp && (
                    <span className="text-xs text-gray-400 font-medium">
                      • {step.timestamp}
                    </span>
                  )}
                </div>
                {step.note && (
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    {step.note}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
