export type RelationshipStatus = 
  | 'Single' 
  | 'In a Relationship' 
  | 'Engaged' 
  | 'Married' 
  | 'It\'s Complicated' 
  | 'Searching for Love';

export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar: string;
  coverImage?: string;
  bio: string;
  relationshipStatus: RelationshipStatus;
  partnerId?: string;
  partnerName?: string;
  anniversaryDate?: string;
  location: string;
  followers: string[]; // list of user ids
  following: string[]; // list of user ids
  isVerified?: boolean;
  loveStreakDays?: number;
  joinedDate: string;
  website?: string;
  interests?: string[];
  lookingFor?: string;
}

export interface Story {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  userStatus: RelationshipStatus;
  mediaUrl: string;
  caption?: string;
  createdAt: string;
  seenBy: string[];
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  userUsername: string;
  text: string;
  createdAt: string;
  likes: string[];
}

export interface Post {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  userUsername: string;
  userStatus: RelationshipStatus;
  content: string;
  mediaUrls?: string[];
  taggedPartnerName?: string;
  relationshipMilestone?: string;
  location?: string;
  feelings?: string;
  likes: string[]; // user IDs
  comments: Comment[];
  sharesCount: number;
  savedBy: string[]; // user IDs
  createdAt: string;
  tags: string[];
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  mediaUrl?: string;
  loveNoteType?: 'heart' | 'rose' | 'card' | 'date_invite';
  createdAt: string;
  read: boolean;
}

export interface Notification {
  id: string;
  recipientId: string;
  actorId: string;
  actorName: string;
  actorAvatar: string;
  actorUsername: string;
  type: 'like' | 'comment' | 'follow' | 'relationship_tagged' | 'milestone';
  postId?: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export type TabType = 'feed' | 'explore' | 'create' | 'messages' | 'notifications' | 'profile';
