'use client';

import { useState } from 'react';
import { MapPin, Calendar, Video, Heart } from 'lucide-react';
import NavigationBar from '@/components/NavigationBar';
import { useStore } from '@/store/useStore';
import { VisitedLocation } from '@/types';
import { format } from 'date-fns';

export default function ProfilePage() {
  const { currentUser, videos, visitedLocations } = useStore();
  const [activeTab, setActiveTab] = useState<'videos' | 'locations'>('videos');

  const userVideos = videos.filter(
    (video) => video.author.id === currentUser?.id
  );

  // モックの訪問地域データ
  const mockVisitedLocations: VisitedLocation[] = [
    {
      id: '1',
      userId: currentUser?.id || '1',
      location: '東京都渋谷区',
      visitedAt: new Date('2024-01-15'),
      videos: videos.filter((v) => v.location === '東京都渋谷区'),
    },
    {
      id: '2',
      userId: currentUser?.id || '1',
      location: '大阪府大阪市',
      visitedAt: new Date('2024-01-10'),
      videos: videos.filter((v) => v.location === '大阪府大阪市'),
    },
  ];

  const allVisitedLocations = visitedLocations.length > 0 
    ? visitedLocations 
    : mockVisitedLocations;

  const user = currentUser || {
    id: '1',
    username: 'あなた',
    avatar: 'https://i.pravatar.cc/150?img=1',
  };

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      {/* プロフィールヘッダー */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-4 mb-4">
          <img
            src={user.avatar}
            alt={user.username}
            className="w-20 h-20 rounded-full border-2 border-primary"
          />
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{user.username}</h1>
            {user.location && (
              <div className="flex items-center gap-1 text-white/60 text-sm mt-1">
                <MapPin className="w-4 h-4" />
                <span>{user.location}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-6">
          <div className="text-center">
            <p className="text-xl font-bold">{userVideos.length}</p>
            <p className="text-sm text-white/60">投稿</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold">
              {userVideos.reduce((sum, v) => sum + v.likes, 0)}
            </p>
            <p className="text-sm text-white/60">いいね</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold">{allVisitedLocations.length}</p>
            <p className="text-sm text-white/60">訪問地域</p>
          </div>
        </div>
      </div>

      {/* タブ */}
      <div className="flex border-b border-white/10">
        <button
          onClick={() => setActiveTab('videos')}
          className={`flex-1 py-4 text-center font-semibold ${
            activeTab === 'videos'
              ? 'text-primary border-b-2 border-primary'
              : 'text-white/60'
          }`}
        >
          投稿動画
        </button>
        <button
          onClick={() => setActiveTab('locations')}
          className={`flex-1 py-4 text-center font-semibold ${
            activeTab === 'locations'
              ? 'text-primary border-b-2 border-primary'
              : 'text-white/60'
          }`}
        >
          訪問地域
        </button>
      </div>

      {/* コンテンツ */}
      <div className="p-4">
        {activeTab === 'videos' ? (
          <div>
            {userVideos.length === 0 ? (
              <div className="text-center py-12 text-white/60">
                <Video className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>まだ投稿がありません</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {userVideos.map((video) => (
                  <div
                    key={video.id}
                    className="relative aspect-[9/16] rounded-lg overflow-hidden"
                  >
                    <img
                      src={video.thumbnailUrl}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 left-2 right-2">
                      <p className="text-white text-sm font-semibold line-clamp-1">
                        {video.title}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center gap-1 text-white text-xs">
                          <Heart className="w-3 h-3" />
                          <span>{video.likes}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            {allVisitedLocations.length === 0 ? (
              <div className="text-center py-12 text-white/60">
                <MapPin className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>まだ訪問地域がありません</p>
              </div>
            ) : (
              <div className="space-y-4">
                {allVisitedLocations.map((location) => (
                  <div
                    key={location.id}
                    className="bg-white/5 rounded-lg p-4 border border-white/10"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-primary" />
                        <h3 className="font-semibold text-lg">{location.location}</h3>
                      </div>
                      <div className="flex items-center gap-1 text-white/60 text-sm">
                        <Calendar className="w-4 h-4" />
                        <span>
                          {format(location.visitedAt, 'yyyy年MM月dd日')}
                        </span>
                      </div>
                    </div>
                    {location.videos.length > 0 && (
                      <div className="grid grid-cols-3 gap-2">
                        {location.videos.slice(0, 3).map((video) => (
                          <div
                            key={video.id}
                            className="aspect-[9/16] rounded-lg overflow-hidden"
                          >
                            <img
                              src={video.thumbnailUrl}
                              alt={video.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                    <p className="text-white/60 text-sm mt-2">
                      {location.videos.length}件の動画
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <NavigationBar />
    </div>
  );
}
