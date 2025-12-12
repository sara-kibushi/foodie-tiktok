'use client';

import { use } from 'react';
import { Hash } from 'lucide-react';
import NavigationBar from '@/components/NavigationBar';
import { useStore } from '@/store/useStore';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function HashtagPage() {
  const params = useParams();
  const tag = params?.tag as string;
  const { videos } = useStore();

  const tagVideos = videos.filter((video) =>
    video.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
            <Hash className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">#{tag}</h1>
            <p className="text-white/60 text-sm mt-1">
              {tagVideos.length}件の動画
            </p>
          </div>
        </div>
      </div>

      <div className="p-4">
        {tagVideos.length === 0 ? (
          <div className="text-center py-12 text-white/60">
            <Hash className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>このタグの動画はまだありません</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {tagVideos.map((video) => (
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
                    <p className="text-white/80 text-xs mt-1">
                      {video.author.restaurantName || video.author.username}
                    </p>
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
