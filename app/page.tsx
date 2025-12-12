'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import VideoFeed from '@/components/VideoFeed';
import NavigationBar from '@/components/NavigationBar';
import { useStore } from '@/store/useStore';
import { mockVideos } from '@/lib/mockData';

export default function HomePage() {
  const router = useRouter();
  const { videos, setVideos, currentUser } = useStore();

  useEffect(() => {
    // ログインチェック
    if (!currentUser) {
      router.push('/login');
      return;
    }

    // モックデータを読み込む
    if (videos.length === 0) {
      setVideos(mockVideos);
    }
  }, [videos.length, setVideos, currentUser, router]);

  useEffect(() => {
    // モックデータを読み込む
    if (videos.length === 0) {
      setVideos(mockVideos);
    }
  }, [videos.length, setVideos]);

  if (!currentUser || videos.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen bg-black text-white">
        <p>読み込み中...</p>
      </div>
    );
  }

  return (
    <main className="relative h-screen overflow-hidden">
      <VideoFeed videos={videos} />
      <NavigationBar />
    </main>
  );
}
