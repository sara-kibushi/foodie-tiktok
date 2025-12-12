export interface User {
  id: string;
  username: string;
  avatar: string;
  isRestaurant?: boolean;
  restaurantName?: string;
  location?: string;
  followers?: string[]; // フォロワーのID配列
  following?: string[]; // フォロー中のID配列
  bio?: string;
}

export interface Comment {
  id: string;
  videoId: string;
  author: User;
  content: string;
  likes: number;
  createdAt: Date;
  replies?: Comment[];
}

export interface Video {
  id: string;
  videoUrl: string;
  thumbnailUrl: string;
  title: string;
  description: string;
  author: User;
  likes: number;
  comments: number;
  shares: number;
  createdAt: Date;
  location?: string;
  tags: string[];
  coupon?: Coupon;
  recipe?: Recipe;
  likedBy?: string[]; // ユーザーIDの配列
  savedBy?: string[]; // ユーザーIDの配列
}

export interface Recipe {
  id: string;
  videoId: string;
  title: string;
  ingredients: string[];
  instructions: string[];
  servingSize: number;
  cookingTime: number; // 分
}

export interface Coupon {
  id: string;
  title: string;
  description: string;
  discount: number;
  expiryDate: Date;
  restaurantId: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: Date;
}

export interface VisitedLocation {
  id: string;
  userId: string;
  location: string;
  visitedAt: Date;
  videos: Video[];
}
