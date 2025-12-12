'use client';

import { useEffect, useState } from 'react';
import { useGesture } from 'react-use-gesture';
import { animated, useSpring } from 'react-spring';
import VideoCard from './VideoCard';
import { useStore } from '@/store/useStore';
import { Video } from '@/types';

interface VideoFeedProps {
  videos: Video[];
}

export default function VideoFeed({ videos }: VideoFeedProps) {
  const { currentVideoIndex, setCurrentVideoIndex, nextVideo, previousVideo } = useStore();
  const [index, setIndex] = useState(0);

  const [{ y }, api] = useSpring(() => ({ y: 0 }));

  useEffect(() => {
    setIndex(currentVideoIndex);
  }, [currentVideoIndex]);

  const bind = useGesture({
    onDrag: ({ down, movement: [, my], direction: [, dy], velocity }) => {
      const trigger = velocity > 0.2 || Math.abs(my) > window.innerHeight * 0.3;
      
      if (!down && trigger) {
        if (dy > 0 && index > 0) {
          // 上にスワイプ（前の動画）
          setIndex(index - 1);
          previousVideo();
        } else if (dy < 0 && index < videos.length - 1) {
          // 下にスワイプ（次の動画）
          setIndex(index + 1);
          nextVideo();
        }
        api.start({ y: 0 });
      } else {
        api.start({ y: down ? my : 0 });
      }
    },
  });

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      <animated.div
        className="absolute w-full h-full"
        style={{
          transform: y.to((val) => `translateY(${val}px)`),
        }}
        {...bind()}
      >
        <div
          className="relative"
          style={{
            transform: `translateY(-${index * 100}%)`,
            transition: 'transform 0.3s ease-out',
          }}
        >
          {videos.map((video, i) => (
            <div key={video.id} className="w-full h-screen">
              <VideoCard video={video} isActive={i === index} />
            </div>
          ))}
        </div>
      </animated.div>

      {/* スワイプインジケーター */}
      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex flex-col gap-2">
        {videos.map((_, i) => (
          <div
            key={i}
            className={`w-1 h-8 rounded-full transition-all ${
              i === index ? 'bg-white' : 'bg-white/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
