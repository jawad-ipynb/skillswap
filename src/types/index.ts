export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  location: string;
  rating: number;
  reviewCount: number;
  joinedDate: string;
  skillsOffered: Skill[];
  skillsWanted: Skill[];
}

export interface Skill {
  id: string;
  title: string;
  description: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  userId: string;
  userName: string;
  userAvatar: string;
  userRating: number;
  createdAt: string;
  kind: 'offer' | 'want';
}

export interface Conversation {
  id: string;
  participant: User;
  lastMessage: string;
  lastMessageDate: string;
  unread: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: string;
}

export interface Toast {
  id: string;
  title: string;
  description?: string;
  variant: 'default' | 'success' | 'error' | 'warning';
}