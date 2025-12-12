'use client';

import { useState } from 'react';
import { Send, ArrowLeft } from 'lucide-react';
import NavigationBar from '@/components/NavigationBar';
import { useStore } from '@/store/useStore';
import { Message, User } from '@/types';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';

export default function MessagesPage() {
  const { messages, currentUser, addMessage } = useStore();
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');

  // モックユーザーリスト
  const chatUsers: User[] = [
    {
      id: '1',
      username: 'chef_tokyo',
      avatar: 'https://i.pravatar.cc/150?img=1',
      isRestaurant: true,
      restaurantName: '東京ラーメン',
    },
    {
      id: '2',
      username: 'cake_lover',
      avatar: 'https://i.pravatar.cc/150?img=2',
    },
  ];

  const getChatMessages = (userId: string) => {
    return messages.filter(
      (msg) =>
        (msg.senderId === userId && msg.receiverId === currentUser?.id) ||
        (msg.senderId === currentUser?.id && msg.receiverId === userId)
    );
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedChat || !currentUser) return;

    const message: Message = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      receiverId: selectedChat,
      content: newMessage,
      createdAt: new Date(),
    };

    addMessage(message);
    setNewMessage('');
  };

  if (selectedChat) {
    const chatUser = chatUsers.find((u) => u.id === selectedChat);
    const chatMessages = getChatMessages(selectedChat);

    return (
      <div className="h-screen flex flex-col bg-black text-white">
        <div className="sticky top-0 bg-black/90 backdrop-blur-lg z-10 border-b border-white/10 p-4 flex items-center gap-3">
          <button onClick={() => setSelectedChat(null)} className="lg:hidden">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <img
            src={chatUser?.avatar || ''}
            alt={chatUser?.username || ''}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <p className="font-semibold">{chatUser?.restaurantName || chatUser?.username}</p>
            {chatUser?.isRestaurant && (
              <p className="text-xs text-white/60">飲食店</p>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {chatMessages.length === 0 ? (
            <div className="text-center text-white/60 py-8">
              <p>まだメッセージがありません</p>
              <p className="text-sm mt-2">メッセージを送信してみましょう</p>
            </div>
          ) : (
            chatMessages.map((message) => {
              const isOwn = message.senderId === currentUser?.id;
              return (
                <div
                  key={message.id}
                  className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                      isOwn
                        ? 'bg-primary text-white'
                        : 'bg-white/10 text-white'
                    }`}
                  >
                    <p>{message.content}</p>
                    <p
                      className={`text-xs mt-1 ${
                        isOwn ? 'text-white/80' : 'text-white/60'
                      }`}
                    >
                      {formatDistanceToNow(message.createdAt, {
                        addSuffix: true,
                      })}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="sticky bottom-20 bg-black/90 backdrop-blur-lg border-t border-white/10 p-4">
          <div className="flex gap-3">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="メッセージを入力..."
              className="flex-1 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-white placeholder-white/60 focus:outline-none focus:border-primary"
            />
            <button
              onClick={handleSendMessage}
              className="w-12 h-12 bg-primary rounded-full flex items-center justify-center"
            >
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <NavigationBar />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-6">メッセージ</h1>

        <div className="space-y-2">
          {chatUsers.map((user) => {
            const chatMessages = getChatMessages(user.id);
            const lastMessage = chatMessages[chatMessages.length - 1];
            return (
              <button
                key={user.id}
                onClick={() => setSelectedChat(user.id)}
                className="w-full flex items-center gap-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
              >
                <img
                  src={user.avatar}
                  alt={user.username}
                  className="w-12 h-12 rounded-full"
                />
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">
                      {user.restaurantName || user.username}
                    </p>
                    {user.isRestaurant && (
                      <span className="px-2 py-0.5 bg-primary text-white text-xs rounded-full">
                        飲食店
                      </span>
                    )}
                  </div>
                  {lastMessage && (
                    <p className="text-sm text-white/60 line-clamp-1">
                      {lastMessage.content}
                    </p>
                  )}
                </div>
                {lastMessage && (
                  <p className="text-xs text-white/40">
                    {formatDistanceToNow(lastMessage.createdAt, {
                      addSuffix: true,
                      locale: ja,
                    })}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <NavigationBar />
    </div>
  );
}
