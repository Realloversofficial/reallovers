import React from 'react';
import { 
  Heart, 
  Bell, 
  MessageCircle, 
  Plus, 
  Search, 
  Home, 
  User as UserIcon, 
  RefreshCw,
  Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RelationshipBadge } from './RelationshipBadge';

interface NavbarProps {
  onUserClick: (userId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onUserClick }) => {
  const { 
    currentUser, 
    activeTab, 
    setActiveTab, 
    setSelectedUserId,
    unreadNotificationsCount, 
    unreadMessagesCount,
    setIsCreatePostOpen,
    setIsSwitchAccountOpen,
    setIsAuthModalOpen
  } = useApp();

  const handleLogoClick = () => {
    setSelectedUserId(null);
    setActiveTab('feed');
  };

  const handleProfileClick = () => {
    setSelectedUserId(null);
    setActiveTab('profile');
  };

  return (
    <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-md border-b border-rose-100/90 shadow-2xs">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          id="app-brand-logo"
          onClick={handleLogoClick}
          className="flex items-center gap-2 cursor-pointer select-none group"
        >
          <div className="w-9 h-9 bg-gradient-to-tr from-rose-500 via-rose-600 to-pink-500 rounded-2xl flex items-center justify-center text-white shadow-md shadow-rose-500/25 group-hover:scale-105 transition-transform">
            <Heart className="w-5 h-5 fill-white" />
          </div>
          <div>
            <span className="font-serif-romantic text-lg sm:text-xl font-bold tracking-tight bg-gradient-to-r from-rose-600 via-pink-600 to-rose-700 bg-clip-text text-transparent">
              RealLovers
            </span>
            <span className="hidden sm:inline-block ml-1 text-[9px] font-bold text-rose-500 uppercase tracking-widest bg-rose-50 px-1.5 py-0.5 rounded-full border border-rose-200">
              Couples & Love
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1">
          <button
            onClick={() => {
              setSelectedUserId(null);
              setActiveTab('feed');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              activeTab === 'feed'
                ? 'bg-rose-50 text-rose-600'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Home className="w-4 h-4" />
            Home
          </button>

          <button
            onClick={() => {
              setSelectedUserId(null);
              setActiveTab('explore');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              activeTab === 'explore'
                ? 'bg-rose-50 text-rose-600'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Search className="w-4 h-4" />
            Explore
          </button>

          <button
            onClick={() => {
              setSelectedUserId(null);
              setActiveTab('messages');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors relative ${
              activeTab === 'messages'
                ? 'bg-rose-50 text-rose-600'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <MessageCircle className="w-4 h-4" />
            Chat
            {unreadMessagesCount > 0 && (
              <span className="w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
            )}
          </button>

          <button
            onClick={() => {
              setSelectedUserId(null);
              setActiveTab('notifications');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors relative ${
              activeTab === 'notifications'
                ? 'bg-rose-50 text-rose-600'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Bell className="w-4 h-4" />
            Alerts
            {unreadNotificationsCount > 0 && (
              <span className="w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
            )}
          </button>
        </nav>

        {/* Right Section Actions & User Persona Pill */}
        <div className="flex items-center gap-2">
          {/* Desktop Create Post Button */}
          <button
            id="desktop-create-post-btn"
            onClick={() => setIsCreatePostOpen(true)}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white text-xs font-semibold shadow-md shadow-rose-500/20 active:scale-95 transition-all"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Share Moment</span>
          </button>

          {/* Persona Switcher Quick Pill */}
          <div
            id="user-persona-switcher"
            onClick={() => setIsSwitchAccountOpen(true)}
            className="flex items-center gap-2 p-1 pl-1.5 sm:pr-2.5 bg-rose-50/70 hover:bg-rose-100 rounded-full border border-rose-200/70 cursor-pointer transition-colors"
            title="Click to Switch Demo User Persona"
          >
            <img
              src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80'}
              alt={currentUser?.name || 'User'}
              className="w-7 h-7 rounded-full object-cover border border-rose-300 shadow-2xs"
            />
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-bold text-slate-800 leading-tight truncate max-w-[100px]">
                {currentUser?.name.split(' ')[0]}
              </span>
              <span className="text-[10px] text-rose-600 font-medium leading-none">
                {currentUser?.relationshipStatus}
              </span>
            </div>
            <RefreshCw className="w-3.5 h-3.5 text-rose-500 ml-0.5" />
          </div>

          {/* Mobile Notifications Bell with Badge */}
          <button
            id="mobile-notif-btn"
            onClick={() => {
              setSelectedUserId(null);
              setActiveTab('notifications');
            }}
            className="md:hidden relative p-2 text-slate-600 hover:text-rose-600 rounded-full hover:bg-rose-50 transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">
                {unreadNotificationsCount}
              </span>
            )}
          </button>

          {/* Mobile Direct Chat icon with Badge */}
          <button
            id="mobile-chat-btn"
            onClick={() => {
              setSelectedUserId(null);
              setActiveTab('messages');
            }}
            className="md:hidden relative p-2 text-slate-600 hover:text-rose-600 rounded-full hover:bg-rose-50 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            {unreadMessagesCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
