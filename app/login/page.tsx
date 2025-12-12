'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { User } from '@/types';

export default function LoginPage() {
  const router = useRouter();
  const { setCurrentUser } = useStore();
  const [username, setUsername] = useState('');
  const [isRestaurant, setIsRestaurant] = useState(false);
  const [restaurantName, setRestaurantName] = useState('');
  const [location, setLocation] = useState('');

  const handleLogin = () => {
    if (!username.trim()) {
      alert('ユーザー名を入力してください');
      return;
    }

    if (isRestaurant && !restaurantName.trim()) {
      alert('飲食店名を入力してください');
      return;
    }

    const user: User = {
      id: Date.now().toString(),
      username,
      avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70) + 1}`,
      isRestaurant,
      restaurantName: isRestaurant ? restaurantName : undefined,
      location: location || undefined,
    };

    setCurrentUser(user);
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
        <h1 className="text-3xl font-bold text-center mb-8 text-white">
          FoodieTikTok
        </h1>
        <p className="text-center text-white/60 mb-8">
          食の動画アプリへようこそ
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2 text-white">
              ユーザー名
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="ユーザー名を入力"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/60 focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-white">
              場所（任意）
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="例: 東京都渋谷区"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/60 focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="isRestaurant"
              checked={isRestaurant}
              onChange={(e) => setIsRestaurant(e.target.checked)}
              className="w-5 h-5 rounded border-white/20 bg-white/10 text-primary focus:ring-primary"
            />
            <label htmlFor="isRestaurant" className="text-white">
              飲食店として登録する
            </label>
          </div>

          {isRestaurant && (
            <div>
              <label className="block text-sm font-semibold mb-2 text-white">
                飲食店名
              </label>
              <input
                type="text"
                value={restaurantName}
                onChange={(e) => setRestaurantName(e.target.value)}
                placeholder="飲食店名を入力"
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/60 focus:outline-none focus:border-primary"
              />
            </div>
          )}

          <button
            onClick={handleLogin}
            className="w-full bg-primary text-white py-3 rounded-lg font-semibold text-lg hover:bg-primary-dark transition-colors mt-6"
          >
            ログイン
          </button>
        </div>
      </div>
    </div>
  );
}
