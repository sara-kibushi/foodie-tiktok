'use client';

import { useState, useRef, useEffect } from 'react';
import { Heart, MessageCircle, Share2, MapPin, Tag, Gift, Bookmark, UserPlus, UserCheck } from 'lucide-react';
import { Video } from '@/types';
import { useStore } from '@/store/useStore';
import { formatDistanceToNow } from 'date-fns';
import CouponModal from './CouponModal';
import CommentModal from './CommentModal';
import RecipeCard from './RecipeCard';

interface VideoCardProps {
  video: Video;
  isActive: boolean;
}

export default function VideoCard({ video, isActive }: VideoCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showCoupon, setShowCoupon] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { likeVideo, currentUser, saveVideo, unsaveVideo, followUser, unfollowUser } = useStore();
  
  const isLiked = currentUser && video.likedBy?.includes(currentUser.id) || false;
  const isSaved = currentUser && video.savedBy?.includes(currentUser.id) || false;
  const isFollowing = currentUser && currentUser.following?.includes(video.author.id) || false;

  useEffect(() => {
    if (isActive && videoRef.current) {
      videoRef.current.play().catch(() => {
        // 自動再生が失敗した場合は無視
      });
      setIsPlaying(true);
    } else if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, [isActive]);

  const handleLike = () => {
    likeVideo(video.id);
  };

  const handleSave = () => {
    if (isSaved) {
      unsaveVideo(video.id);
    } else {
      saveVideo(video.id);
    }
  };

  const handleFollow = () => {
    if (isFollowing) {
      unfollowUser(video.author.id);
    } else {
      followUser(video.author.id);
    }
  };

  const handleVideoClick = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  return (
    <>
      <div className="relative w-full h-screen bg-black flex items-center justify-center">
        {/* 動画 */}
        <video
          ref={videoRef}
          src={video.videoUrl}
          className="w-full h-full object-cover"
          loop
          muted
          playsInline
          onClick={handleVideoClick}
        />

        {/* 動画情報オーバーレイ */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
          {/* ユーザー情報 */}
          <div className="flex items-center gap-3 mb-3">
            <img
              src={video.author.avatar}
              alt={video.author.username}
              className="w-10 h-10 rounded-full border-2 border-white"
            />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">
                  {video.author.restaurantName || video.author.username}
                </span>
                {video.author.isRestaurant && (
                  <span className="px-2 py-0.5 bg-primary text-white text-xs rounded-full">
                    飲食店
                  </span>
                )}
              </div>
              {video.location && (
                <div className="flex items-center gap-1 text-white/80 text-sm">
                  <MapPin className="w-3 h-3" />
                  <span>{video.location}</span>
                </div>
              )}
            </div>
            {currentUser && currentUser.id !== video.author.id && (
              <button
                onClick={handleFollow}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                  isFollowing
                    ? 'bg-white/20 text-white'
                    : 'bg-primary text-white'
                }`}
              >
                {isFollowing ? (
                  <>
                    <UserCheck className="w-3 h-3 inline mr-1" />
                    フォロー中
                  </>
                ) : (
                  <>
                    <UserPlus className="w-3 h-3 inline mr-1" />
                    フォロー
                  </>
                )}
              </button>
            )}
          </div>

          {/* 説明文 */}
          <p className="text-white mb-2 line-clamp-2">{video.description}</p>

          {/* タグ */}
          {video.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {video.tags.map((tag) => (
                <a
                  key={tag}
                  href={`/hashtag/${encodeURIComponent(tag)}`}
                  className="flex items-center gap-1 px-2 py-1 bg-white/20 text-white text-xs rounded-full hover:bg-white/30 transition-colors"
                >
                  <Tag className="w-3 h-3" />
                  {tag}
                </a>
              ))}
            </div>
          )}

          {/* 投稿時間 */}
          <p className="text-white/60 text-xs mb-4">
            {formatDistanceToNow(video.createdAt, { addSuffix: true })}
          </p>

          {/* レシピ */}
          {video.recipe && (
            <div className="mb-4">
              <RecipeCard recipe={video.recipe} />
            </div>
          )}
        </div>

        {/* 右側のアクションボタン */}
        <div className="absolute right-4 bottom-32 flex flex-col gap-6">
          <button
            onClick={handleLike}
            className="flex flex-col items-center gap-1 text-white"
          >
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                isLiked ? 'bg-primary' : 'bg-white/20'
              }`}
            >
              <Heart className={`w-6 h-6 ${isLiked ? 'fill-white' : ''}`} />
            </div>
            <span className="text-xs font-semibold">
              {video.likes.toLocaleString()}
            </span>
          </button>

          <button
            onClick={() => setShowComments(true)}
            className="flex flex-col items-center gap-1 text-white"
          >
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <MessageCircle className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold">{video.comments}</span>
          </button>

          <button className="flex flex-col items-center gap-1 text-white">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <Share2 className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold">{video.shares}</span>
          </button>

          {/* お気に入りボタン */}
          <button
            onClick={handleSave}
            className="flex flex-col items-center gap-1 text-white"
          >
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                isSaved ? 'bg-primary' : 'bg-white/20'
              }`}
            >
              <Bookmark className={`w-6 h-6 ${isSaved ? 'fill-white' : ''}`} />
            </div>
            <span className="text-xs font-semibold">保存</span>
          </button>

          {/* クーポンボタン（飲食店の場合） */}
          {video.coupon && (
            <button
              onClick={() => setShowCoupon(true)}
              className="flex flex-col items-center gap-1 text-white"
            >
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center animate-pulse">
                <Gift className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold">クーポン</span>
            </button>
          )}
        </div>
      </div>

      {/* クーポンモーダル */}
      {showCoupon && video.coupon && (
        <CouponModal
          coupon={video.coupon}
          restaurant={video.author}
          onClose={() => setShowCoupon(false)}
        />
      )}

      {/* コメントモーダル */}
      {showComments && (
        <CommentModal
          video={video}
          onClose={() => setShowComments(false)}
        />
      )}
    </>
  );
}
