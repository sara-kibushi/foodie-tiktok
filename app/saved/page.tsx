'use client';

import { Bookmark } from 'lucide-react';
import NavigationBar from '@/components/NavigationBar';
import { useStore } from '@/store/useStore';
import Link from 'next/link';

export default function SavedPage() {
  const { savedVideos, currentUser } = useStore();

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p>ログインしてください</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <div className="p-6 border-b border-white/10">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Bookmark className="w-6 h-6 text-primary" />
          お気に入り
        </h1>
        <p className="text-white/60 text-sm mt-1">
          {savedVideos.length}件の動画を保存しています
        </p>
      </div>

      <div className="p-4">
        {savedVideos.length === 0 ? (
          <div className="text-center py-12 text-white/60">
            <Bookmark className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>まだ保存した動画がありません</p>
            <p className="text-sm mt-2">気に入った動画を保存しましょう</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {savedVideos.map((video) => (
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
