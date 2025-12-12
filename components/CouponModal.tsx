'use client';

import { X, Gift, MapPin } from 'lucide-react';
import { Coupon, User } from '@/types';
import { format } from 'date-fns';

interface CouponModalProps {
  coupon: Coupon;
  restaurant: User;
  onClose: () => void;
}

export default function CouponModal({ coupon, restaurant, onClose }: CouponModalProps) {
  const handleGetCoupon = () => {
    // クーポン取得処理（将来的に実装）
    alert(`クーポンを取得しました！\n${coupon.title}\n有効期限: ${format(coupon.expiryDate, 'yyyy年MM月dd日')}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <Gift className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-2">{coupon.title}</h2>
          <p className="text-gray-600">{coupon.description}</p>
        </div>

        <div className="bg-primary/10 rounded-lg p-4 mb-6">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">割引率</p>
            <p className="text-4xl font-bold text-primary">{coupon.discount}%</p>
          </div>
        </div>

        <div className="mb-6 space-y-3">
          <div className="flex items-center gap-2 text-gray-700">
            <MapPin className="w-5 h-5 text-primary" />
            <span className="font-semibold">{restaurant.restaurantName || restaurant.username}</span>
          </div>
          {restaurant.location && (
            <p className="text-sm text-gray-600 ml-7">{restaurant.location}</p>
          )}
          <p className="text-sm text-gray-600 ml-7">
            有効期限: {format(coupon.expiryDate, 'yyyy年MM月dd日')}
          </p>
        </div>

        <button
          onClick={handleGetCoupon}
          className="w-full bg-primary text-white py-4 rounded-lg font-semibold text-lg hover:bg-primary-dark transition-colors"
        >
          クーポンを取得する
        </button>
      </div>
    </div>
  );
}
