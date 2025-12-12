'use client';

import { useState, useEffect } from 'react';
import { Search, MapPin, X } from 'lucide-react';
import NavigationBar from '@/components/NavigationBar';
import { useStore } from '@/store/useStore';
import { Video } from '@/types';
import Link from 'next/link';
import Image from 'next/image';

export default function SearchPage() {
  const { videos, selectedLocation, setSelectedLocation, filterVideosByLocation } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredVideos, setFilteredVideos] = useState<Video[]>(videos);
  const [locations] = useState<string[]>([
    '東京都渋谷区',
    '東京都新宿区',
    '大阪府大阪市',
    '京都府京都市',
    '神奈川県横浜市',
  ]);

  useEffect(() => {
    let result = videos;

    // 地域フィルター
    if (selectedLocation) {
      result = filterVideosByLocation(selectedLocation);
    }

    // 検索クエリフィルター
    if (searchQuery) {
      result = result.filter(
        (video) =>
          video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          video.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          video.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    setFilteredVideos(result);
  }, [searchQuery, selectedLocation, videos, filterVideosByLocation]);

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <div className="sticky top-0 bg-black/90 backdrop-blur-lg z-10 p-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
            <input
              type="text"
              placeholder="動画を検索..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/10 border border-white/20 rounded-full py-2 pl-10 pr-4 text-white placeholder-white/60 focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        {/* 地域フィルター */}
        <div className="mt-4 flex flex-wrap gap-2">
          {selectedLocation && (
            <button
              onClick={() => setSelectedLocation(null)}
              className="flex items-center gap-1 px-3 py-1 bg-primary text-white rounded-full text-sm"
            >
              <X className="w-4 h-4" />
              {selectedLocation}
            </button>
          )}
          {locations.map((location) => (
            <button
              key={location}
              onClick={() => setSelectedLocation(location)}
              className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm transition-colors ${
                selectedLocation === location
                  ? 'bg-primary text-white'
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
            >
              <MapPin className="w-4 h-4" />
              {location}
            </button>
          ))}
        </div>
      </div>

      {/* 検索結果 */}
      <div className="p-4">
        {filteredVideos.length === 0 ? (
          <div className="text-center py-12 text-white/60">
            <p>検索結果が見つかりませんでした</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {filteredVideos.map((video) => (
              <Link
                key={video.id}
                href={`/video/${video.id}`}
                className="relative aspect-[9/16] rounded-lg overflow-hidden group"
              >
                <img
                  src={video.thumbnailUrl}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="text-white text-sm font-semibold line-clamp-2">
                      {video.title}
                    </p>
                    <p className="text-white/80 text-xs mt-1">{video.author.username}</p>
                  </div>
                </div>
                <div className="absolute top-2 right-2 flex items-center gap-1 text-white text-xs">
                  <span>❤️</span>
                  <span>{video.likes}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <NavigationBar />
    </div>
  );
}
