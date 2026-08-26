import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { User, Post, Story, Notification, Message, RelationshipStatus, TabType } from '../types';
import { 
  INITIAL_USERS, 
  INITIAL_POSTS, 
  INITIAL_STORIES, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_MESSAGES 
} from '../data/seedData';

interface AppContextType {
  currentUser: User | null;
  users: User[];
  posts: Post[];
  stories: Story[];
  notifications: Notification[];
  messages: Message[];
  activeTab: TabType;
  selectedUserId: string | null;
  activeChatUserId: string | null;
  isCreatePostOpen: boolean;
  isCreateStoryOpen: boolean;
  isAuthModalOpen: boolean;
  isSwitchAccountOpen: boolean;
  unreadNotificationsCount: number;
  unreadMessagesCount: number;
  setActiveTab: (tab: TabType) => void;
  setSelectedUserId: (userId: string | null) => void;
  setActiveChatUserId: (userId: string | null) => void;
  setIsCreatePostOpen: (open: boolean) => void;
  setIsCreateStoryOpen: (open: boolean) => void;
  setIsAuthModalOpen: (open: boolean) => void;
  setIsSwitchAccountOpen: (open: boolean) => void;
  switchUser: (userId: string) => void;
  login: (emailOrUsername: string) => boolean;
  signup: (userData: Partial<User>) => void;
  logout: () => void;
  likePost: (postId: string) => void;
  addComment: (postId: string, text: string) => void;
  toggleSavePost: (postId: string) => void;
  createPost: (data: {
    content: string;
    mediaUrls?: string[];
    taggedPartnerName?: string;
    relationshipMilestone?: string;
    location?: string;
    feelings?: string;
    tags?: string[];
  }) => void;
  deletePost: (postId: string) => void;
  sharePost: (postId: string) => void;
  toggleFollow: (targetUserId: string) => void;
  updateProfile: (data: Partial<User>) => void;
  addStory: (data: { mediaUrl: string; caption?: string }) => void;
  markStorySeen: (storyId: string) => void;
  sendMessage: (receiverId: string, text: string, loveNoteType?: 'heart' | 'rose' | 'card' | 'date_invite', mediaUrl?: string) => void;
  markNotificationsAsRead: () => void;
  resetToDemoData: () => void;
  getUserById: (id: string) => User | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  USERS: 'reallovers_users_v1',
  POSTS: 'reallovers_posts_v1',
  STORIES: 'reallovers_stories_v1',
  NOTIFICATIONS: 'reallovers_notifs_v1',
  MESSAGES: 'reallovers_msgs_v1',
  CURRENT_USER_ID: 'reallovers_cur_uid_v1',
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USERS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_USERS;
  });

  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.POSTS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_POSTS;
  });

  const [stories, setStories] = useState<Story[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.STORIES);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_STORIES;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_NOTIFICATIONS;
  });

  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.MESSAGES);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_MESSAGES;
  });

  const [currentUserId, setCurrentUserId] = useState<string>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_USER_ID);
    return saved || 'user-1';
  });

  const [activeTab, setActiveTab] = useState<TabType>('feed');
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [activeChatUserId, setActiveChatUserId] = useState<string | null>(null);
  const [isCreatePostOpen, setIsCreatePostOpen] = useState<boolean>(false);
  const [isCreateStoryOpen, setIsCreateStoryOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isSwitchAccountOpen, setIsSwitchAccountOpen] = useState<boolean>(false);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.STORIES, JSON.stringify(stories));
  }, [stories]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER_ID, currentUserId);
  }, [currentUserId]);

  const currentUser = users.find((u) => u.id === currentUserId) || users[0] || null;

  const getUserById = (id: string) => users.find((u) => u.id === id);

  const unreadNotificationsCount = notifications.filter(
    (n) => n.recipientId === currentUserId && !n.read
  ).length;

  const unreadMessagesCount = messages.filter(
    (m) => m.receiverId === currentUserId && !m.read
  ).length;

  const switchUser = (userId: string) => {
    const target = users.find((u) => u.id === userId);
    if (target) {
      setCurrentUserId(target.id);
      setIsSwitchAccountOpen(false);
    }
  };

  const login = (emailOrUsername: string): boolean => {
    const found = users.find(
      (u) =>
        u.email.toLowerCase() === emailOrUsername.toLowerCase() ||
        u.username.toLowerCase() === emailOrUsername.toLowerCase().replace('@', '')
    );
    if (found) {
      setCurrentUserId(found.id);
      setIsAuthModalOpen(false);
      return true;
    }
    return false;
  };

  const signup = (userData: Partial<User>) => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: userData.name || 'Lovely Soul',
      username: userData.username || `user_${Math.floor(Math.random() * 10000)}`,
      email: userData.email || 'user@reallovers.app',
      avatar: userData.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
      bio: userData.bio || 'Exploring love and deep connections on RealLovers ✨',
      relationshipStatus: userData.relationshipStatus || 'Single',
      location: userData.location || 'New York, USA',
      partnerName: userData.partnerName,
      anniversaryDate: userData.anniversaryDate,
      followers: [],
      following: ['user-1', 'user-2'],
      joinedDate: 'Just now',
      interests: ['Romance', 'Travel', 'Cozy Dates']
    };

    setUsers((prev) => [newUser, ...prev]);
    setCurrentUserId(newUser.id);
    setIsAuthModalOpen(false);
  };

  const logout = () => {
    // switch to guest or first user
    setIsAuthModalOpen(true);
  };

  const likePost = (postId: string) => {
    if (!currentUser) return;
    const uid = currentUser.id;

    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id !== postId) return post;
        const alreadyLiked = post.likes.includes(uid);
        const updatedLikes = alreadyLiked
          ? post.likes.filter((id) => id !== uid)
          : [...post.likes, uid];

        // If newly liked and not own post, create notification
        if (!alreadyLiked && post.userId !== uid) {
          const newNotif: Notification = {
            id: `notif-${Date.now()}`,
            recipientId: post.userId,
            actorId: uid,
            actorName: currentUser.name,
            actorAvatar: currentUser.avatar,
            actorUsername: currentUser.username,
            type: 'like',
            postId: post.id,
            message: `liked your romantic post: "${post.content.slice(0, 40)}..."`,
            createdAt: 'Just now',
            read: false
          };
          setNotifications((prev) => [newNotif, ...prev]);
        }

        return { ...post, likes: updatedLikes };
      })
    );
  };

  const addComment = (postId: string, text: string) => {
    if (!currentUser || !text.trim()) return;

    const newComment = {
      id: `comment-${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      userUsername: currentUser.username,
      text: text.trim(),
      createdAt: 'Just now',
      likes: []
    };

    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id !== postId) return post;

        if (post.userId !== currentUser.id) {
          const newNotif: Notification = {
            id: `notif-${Date.now()}`,
            recipientId: post.userId,
            actorId: currentUser.id,
            actorName: currentUser.name,
            actorAvatar: currentUser.avatar,
            actorUsername: currentUser.username,
            type: 'comment',
            postId: post.id,
            message: `commented: "${text.trim().slice(0, 45)}"`,
            createdAt: 'Just now',
            read: false
          };
          setNotifications((prev) => [newNotif, ...prev]);
        }

        return {
          ...post,
          comments: [...post.comments, newComment]
        };
      })
    );
  };

  const toggleSavePost = (postId: string) => {
    if (!currentUser) return;
    const uid = currentUser.id;

    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const saved = post.savedBy || [];
        const isSaved = saved.includes(uid);
        return {
          ...post,
          savedBy: isSaved ? saved.filter((id) => id !== uid) : [...saved, uid]
        };
      })
    );
  };

  const createPost = (data: {
    content: string;
    mediaUrls?: string[];
    taggedPartnerName?: string;
    relationshipMilestone?: string;
    location?: string;
    feelings?: string;
    tags?: string[];
  }) => {
    if (!currentUser) return;

    const newPost: Post = {
      id: `post-${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      userUsername: currentUser.username,
      userStatus: currentUser.relationshipStatus,
      content: data.content,
      mediaUrls: data.mediaUrls && data.mediaUrls.length > 0 ? data.mediaUrls : undefined,
      taggedPartnerName: data.taggedPartnerName || (currentUser.partnerName ? currentUser.partnerName : undefined),
      relationshipMilestone: data.relationshipMilestone,
      location: data.location || currentUser.location,
      feelings: data.feelings,
      likes: [],
      comments: [],
      sharesCount: 0,
      savedBy: [],
      createdAt: 'Just now',
      tags: data.tags && data.tags.length > 0 ? data.tags : ['RealLovers', 'Romance']
    };

    setPosts((prev) => [newPost, ...prev]);
    setIsCreatePostOpen(false);

    if (data.relationshipMilestone) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#e11d48', '#fda4af', '#fb7185', '#f43f5e', '#ffd166']
        });
      } catch (e) {
        console.error(e);
      }
    }
  };

  const deletePost = (postId: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  };

  const sharePost = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, sharesCount: p.sharesCount + 1 } : p))
    );
  };

  const toggleFollow = (targetUserId: string) => {
    if (!currentUser || currentUser.id === targetUserId) return;
    const uid = currentUser.id;

    const isFollowing = currentUser.following.includes(targetUserId);

    setUsers((prevUsers) =>
      prevUsers.map((user) => {
        if (user.id === uid) {
          return {
            ...user,
            following: isFollowing
              ? user.following.filter((id) => id !== targetUserId)
              : [...user.following, targetUserId]
          };
        }
        if (user.id === targetUserId) {
          const target = {
            ...user,
            followers: isFollowing
              ? user.followers.filter((id) => id !== uid)
              : [...user.followers, uid]
          };
          return target;
        }
        return user;
      })
    );

    if (!isFollowing) {
      const targetUser = users.find((u) => u.id === targetUserId);
      if (targetUser) {
        const newNotif: Notification = {
          id: `notif-${Date.now()}`,
          recipientId: targetUserId,
          actorId: uid,
          actorName: currentUser.name,
          actorAvatar: currentUser.avatar,
          actorUsername: currentUser.username,
          type: 'follow',
          message: 'started following you on RealLovers.',
          createdAt: 'Just now',
          read: false
        };
        setNotifications((prev) => [newNotif, ...prev]);
      }
    }
  };

  const updateProfile = (data: Partial<User>) => {
    if (!currentUser) return;
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, ...data } : u))
    );

    // Also update post authors for current user
    setPosts((prev) =>
      prev.map((p) => {
        if (p.userId === currentUser.id) {
          return {
            ...p,
            userName: data.name || p.userName,
            userAvatar: data.avatar || p.userAvatar,
            userUsername: data.username || p.userUsername,
            userStatus: (data.relationshipStatus as RelationshipStatus) || p.userStatus
          };
        }
        return p;
      })
    );
  };

  const addStory = (data: { mediaUrl: string; caption?: string }) => {
    if (!currentUser) return;

    const newStory: Story = {
      id: `story-${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      userStatus: currentUser.relationshipStatus,
      mediaUrl: data.mediaUrl,
      caption: data.caption,
      createdAt: 'Just now',
      seenBy: []
    };

    setStories((prev) => [newStory, ...prev]);
    setIsCreateStoryOpen(false);
  };

  const markStorySeen = (storyId: string) => {
    if (!currentUser) return;
    setStories((prev) =>
      prev.map((s) => {
        if (s.id === storyId && !s.seenBy.includes(currentUser.id)) {
          return { ...s, seenBy: [...s.seenBy, currentUser.id] };
        }
        return s;
      })
    );
  };

  const sendMessage = (
    receiverId: string, 
    text: string, 
    loveNoteType?: 'heart' | 'rose' | 'card' | 'date_invite', 
    mediaUrl?: string
  ) => {
    if (!currentUser) return;

    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      receiverId,
      text,
      loveNoteType,
      mediaUrl,
      createdAt: 'Just now',
      read: false
    };

    setMessages((prev) => [...prev, newMsg]);

    // Simulated interactive romantic reply after 1.8 seconds if user messages a demo user
    const receiver = users.find((u) => u.id === receiverId);
    if (receiver && receiver.id !== currentUser.id) {
      setTimeout(() => {
        const replies = [
          `Aw, thank you so much! Sending you love & warm smiles ❤️✨`,
          `Love this! How has your week been going? 🌹`,
          `You always bring such positive energy! So happy we connected on RealLovers 🥂`,
          `That sounds wonderful! Let's definitely catch up soon ✨`,
          `Thank you for thinking of me! Hope your day is as lovely as you are 💌`
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        const simulatedReply: Message = {
          id: `msg-reply-${Date.now()}`,
          senderId: receiver.id,
          receiverId: currentUser.id,
          text: randomReply,
          createdAt: 'Just now',
          read: false
        };
        setMessages((prev) => [...prev, simulatedReply]);
      }, 1600);
    }
  };

  const markNotificationsAsRead = () => {
    setNotifications((prev) =>
      prev.map((n) => (n.recipientId === currentUserId ? { ...n, read: true } : n))
    );
  };

  const resetToDemoData = () => {
    setUsers(INITIAL_USERS);
    setPosts(INITIAL_POSTS);
    setStories(INITIAL_STORIES);
    setNotifications(INITIAL_NOTIFICATIONS);
    setMessages(INITIAL_MESSAGES);
    setCurrentUserId('user-1');
    localStorage.removeItem(STORAGE_KEYS.USERS);
    localStorage.removeItem(STORAGE_KEYS.POSTS);
    localStorage.removeItem(STORAGE_KEYS.STORIES);
    localStorage.removeItem(STORAGE_KEYS.NOTIFICATIONS);
    localStorage.removeItem(STORAGE_KEYS.MESSAGES);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER_ID);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        posts,
        stories,
        notifications,
        messages,
        activeTab,
        selectedUserId,
        activeChatUserId,
        isCreatePostOpen,
        isCreateStoryOpen,
        isAuthModalOpen,
        isSwitchAccountOpen,
        unreadNotificationsCount,
        unreadMessagesCount,
        setActiveTab,
        setSelectedUserId,
        setActiveChatUserId,
        setIsCreatePostOpen,
        setIsCreateStoryOpen,
        setIsAuthModalOpen,
        setIsSwitchAccountOpen,
        switchUser,
        login,
        signup,
        logout,
        likePost,
        addComment,
        toggleSavePost,
        createPost,
        deletePost,
        sharePost,
        toggleFollow,
        updateProfile,
        addStory,
        markStorySeen,
        sendMessage,
        markNotificationsAsRead,
        resetToDemoData,
        getUserById,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
