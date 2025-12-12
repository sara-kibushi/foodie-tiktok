import { create } from 'zustand';
import { Video, User, Message, VisitedLocation, Comment } from '@/types';

interface AppState {
  currentUser: User | null;
  videos: Video[];
  currentVideoIndex: number;
  messages: Message[];
  visitedLocations: VisitedLocation[];
  selectedLocation: string | null;
  comments: Comment[];
  savedVideos: Video[];
  currentPosition: { lat: number; lng: number } | null;
  
  setCurrentUser: (user: User | null) => void;
  setVideos: (videos: Video[]) => void;
  setCurrentVideoIndex: (index: number) => void;
  nextVideo: () => void;
  previousVideo: () => void;
  addVideo: (video: Video) => void;
  likeVideo: (videoId: string) => void;
  addMessage: (message: Message) => void;
  addVisitedLocation: (location: VisitedLocation) => void;
  setSelectedLocation: (location: string | null) => void;
  filterVideosByLocation: (location: string) => Video[];
  addComment: (comment: Comment) => void;
  likeComment: (commentId: string) => void;
  saveVideo: (videoId: string) => void;
  unsaveVideo: (videoId: string) => void;
  followUser: (userId: string) => void;
  unfollowUser: (userId: string) => void;
  setCurrentPosition: (position: { lat: number; lng: number } | null) => void;
}

export const useStore = create<AppState>((set, get) => ({
  currentUser: null,
  videos: [],
  currentVideoIndex: 0,
  messages: [],
  visitedLocations: [],
  selectedLocation: null,
  comments: [],
  savedVideos: [],
  currentPosition: null,

  setCurrentUser: (user) => set({ currentUser: user }),
  
  setVideos: (videos) => set({ videos, currentVideoIndex: 0 }),
  
  setCurrentVideoIndex: (index) => 
    set({ currentVideoIndex: Math.max(0, Math.min(index, get().videos.length - 1)) }),
  
  nextVideo: () => {
    const { currentVideoIndex, videos } = get();
    if (currentVideoIndex < videos.length - 1) {
      set({ currentVideoIndex: currentVideoIndex + 1 });
    }
  },
  
  previousVideo: () => {
    const { currentVideoIndex } = get();
    if (currentVideoIndex > 0) {
      set({ currentVideoIndex: currentVideoIndex - 1 });
    }
  },
  
  addVideo: (video) => set((state) => ({ videos: [video, ...state.videos] })),
  
  likeVideo: (videoId) => {
    const { currentUser, videos } = get();
    if (!currentUser) return;
    
    set((state) => ({
      videos: state.videos.map((video) => {
        if (video.id === videoId) {
          const isLiked = video.likedBy?.includes(currentUser.id) || false;
          const newLikedBy = isLiked
            ? video.likedBy?.filter((id) => id !== currentUser.id) || []
            : [...(video.likedBy || []), currentUser.id];
          
          return {
            ...video,
            likes: isLiked ? video.likes - 1 : video.likes + 1,
            likedBy: newLikedBy,
          };
        }
        return video;
      }),
    }));
  },
  
  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),
  
  addVisitedLocation: (location) =>
    set((state) => ({ visitedLocations: [...state.visitedLocations, location] })),
  
  setSelectedLocation: (location) => set({ selectedLocation: location }),
  
  filterVideosByLocation: (location) => {
    const { videos } = get();
    return videos.filter((video) => video.location === location);
  },

  addComment: (comment) => {
    set((state) => ({
      comments: [...state.comments, comment],
      videos: state.videos.map((video) =>
        video.id === comment.videoId
          ? { ...video, comments: video.comments + 1 }
          : video
      ),
    }));
  },

  likeComment: (commentId) =>
    set((state) => ({
      comments: state.comments.map((comment) =>
        comment.id === commentId
          ? { ...comment, likes: comment.likes + 1 }
          : comment
      ),
    })),

  saveVideo: (videoId) => {
    const { videos, currentUser } = get();
    if (!currentUser) return;
    
    const video = videos.find((v) => v.id === videoId);
    if (!video) return;
    
    set((state) => ({
      savedVideos: [...state.savedVideos, video],
      videos: state.videos.map((v) =>
        v.id === videoId
          ? {
              ...v,
              savedBy: [...(v.savedBy || []), currentUser.id],
            }
          : v
      ),
    }));
  },

  unsaveVideo: (videoId) => {
    const { currentUser } = get();
    if (!currentUser) return;
    
    set((state) => ({
      savedVideos: state.savedVideos.filter((v) => v.id !== videoId),
      videos: state.videos.map((v) =>
        v.id === videoId
          ? {
              ...v,
              savedBy: v.savedBy?.filter((id) => id !== currentUser.id) || [],
            }
          : v
      ),
    }));
  },

  followUser: (userId) => {
    const { currentUser } = get();
    if (!currentUser || userId === currentUser.id) return;
    
    set((state) => ({
      currentUser: state.currentUser
        ? {
            ...state.currentUser,
            following: [...(state.currentUser.following || []), userId],
          }
        : null,
    }));
  },

  unfollowUser: (userId) => {
    const { currentUser } = get();
    if (!currentUser) return;
    
    set((state) => ({
      currentUser: state.currentUser
        ? {
            ...state.currentUser,
            following: state.currentUser.following?.filter((id) => id !== userId) || [],
          }
        : null,
    }));
  },

  setCurrentPosition: (position) => set({ currentPosition: position }),
}));
