'use client';

import { useState } from 'react';
import { X, Heart, Send } from 'lucide-react';
import { Comment as CommentType, Video } from '@/types';
import { useStore } from '@/store/useStore';
import { formatDistanceToNow } from 'date-fns';

interface CommentModalProps {
  video: Video;
  onClose: () => void;
}

export default function CommentModal({ video, onClose }: CommentModalProps) {
  const { comments, currentUser, addComment, likeComment } = useStore();
  const [newComment, setNewComment] = useState('');

  const videoComments = comments.filter((c) => c.videoId === video.id);

  const handleSubmit = () => {
    if (!newComment.trim() || !currentUser) return;

    const comment: CommentType = {
      id: Date.now().toString(),
      videoId: video.id,
      author: currentUser,
      content: newComment,
      likes: 0,
      createdAt: new Date(),
    };

    addComment(comment);
    setNewComment('');
  };

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex flex-col">
      <div className="bg-black border-b border-white/10 p-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">コメント</h2>
        <button onClick={onClose} className="text-white/60 hover:text-white">
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {videoComments.length === 0 ? (
          <div className="text-center py-12 text-white/60">
            <p>まだコメントがありません</p>
            <p className="text-sm mt-2">最初のコメントを投稿してみましょう</p>
          </div>
        ) : (
          videoComments.map((comment) => (
            <div key={comment.id} className="flex gap-3">
              <img
                src={comment.author.avatar}
                alt={comment.author.username}
                className="w-10 h-10 rounded-full flex-shrink-0"
              />
              <div className="flex-1">
                <div className="bg-white/10 rounded-lg p-3">
                  <p className="font-semibold text-white text-sm mb-1">
                    {comment.author.restaurantName || comment.author.username}
                  </p>
                  <p className="text-white/90 text-sm">{comment.content}</p>
                </div>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-white/60 text-xs">
                    {formatDistanceToNow(comment.createdAt, { addSuffix: true })}
                  </span>
                  <button
                    onClick={() => likeComment(comment.id)}
                    className="flex items-center gap-1 text-white/60 hover:text-primary text-xs"
                  >
                    <Heart className="w-4 h-4" />
                    <span>{comment.likes}</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="bg-black border-t border-white/10 p-4">
        <div className="flex gap-3">
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder="コメントを入力..."
            className="flex-1 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-white placeholder-white/60 focus:outline-none focus:border-primary"
          />
          <button
            onClick={handleSubmit}
            className="w-10 h-10 bg-primary rounded-full flex items-center justify-center"
          >
            <Send className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
