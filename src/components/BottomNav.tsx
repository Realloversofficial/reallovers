import React from 'react';
import { Home, Search, Plus, MessageCircle, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TabType } from '../types';

export const BottomNav: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab, 
    setSelectedUserId, 
    currentUser, 
    unreadMessagesCount,
    setIsCreatePostOpen
  } = useApp();

  const handleTabClick = (tab: TabType) => {
    if (tab === 'create') {
      setIsCreatePostOpen(true);
      return;
    }
    setSelectedUserId(null);
    setActiveTab(tab);
  };

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-lg border-t border-rose-100/90 shadow-[0_-4px_20px_rgba(0,0,0,0.04)] md:hidden">
      <div className="flex items-center justify-around h-16 px-2 max-w-lg mx-auto">
        {/* 1. Feed / Home */}
        <button
          id="nav-tab-feed"
          onClick={() => handleTabClick('feed')}
          className={`flex flex-col items-center justify-center flex-1 h-full transition-all active:scale-90 ${
            activeTab === 'feed'
              ? 'text-rose-600'
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <Home
            className={`w-5 h-5 transition-transform ${
              activeTab === 'feed' ? 'stroke-[2.5] scale-110' : 'stroke-[1.8]'
            }`}
          />
          <span
            className={`text-[10px] mt-1 ${
              activeTab === 'feed' ? 'font-bold' : 'font-medium'
            }`}
          >
            Feed
          </span>
        </button>

        {/* 2. Explore / Search */}
        <button
          id="nav-tab-explore"
          onClick={() => handleTabClick('explore')}
          className={`flex flex-col items-center justify-center flex-1 h-full transition-all active:scale-90 ${
            activeTab === 'explore'
              ? 'text-rose-600'
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <Search
            className={`w-5 h-5 transition-transform ${
              activeTab === 'explore' ? 'stroke-[2.5] scale-110' : 'stroke-[1.8]'
            }`}
          />
          <span
            className={`text-[10px] mt-1 ${
              activeTab === 'explore' ? 'font-bold' : 'font-medium'
            }`}
          >
            Explore
          </span>
        </button>

        {/* 3. Center Create Action (+) */}
        <div className="flex-1 flex items-center justify-center">
          <button
            id="nav-tab-create"
            onClick={() => handleTabClick('create')}
            className="w-12 h-12 rounded-full bg-gradient-to-tr from-rose-500 via-rose-600 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white flex items-center justify-center shadow-lg shadow-rose-500/35 transition-transform active:scale-90 -translate-y-2 border-2 border-white ring-2 ring-rose-200"
            title="Create Love Post"
          >
            <Plus className="w-6 h-6 stroke-[3]" />
          </button>
        </div>

        {/* 4. Messages / Chat */}
        <button
          id="nav-tab-messages"
          onClick={() => handleTabClick('messages')}
          className={`relative flex flex-col items-center justify-center flex-1 h-full transition-all active:scale-90 ${
            activeTab === 'messages'
              ? 'text-rose-600'
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <div className="relative">
            <MessageCircle
              className={`w-5 h-5 transition-transform ${
                activeTab === 'messages' ? 'stroke-[2.5] scale-110' : 'stroke-[1.8]'
              }`}
            />
            {unreadMessagesCount > 0 && (
              <span className="absolute -top-1 -right-1.5 min-w-[14px] h-3.5 px-0.5 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">
                {unreadMessagesCount}
              </span>
            )}
          </div>
          <span
            className={`text-[10px] mt-1 ${
              activeTab === 'messages' ? 'font-bold' : 'font-medium'
            }`}
          >
            Chat
          </span>
        </button>

        {/* 5. Profile */}
        <button
          id="nav-tab-profile"
          onClick={() => handleTabClick('profile')}
          className={`flex flex-col items-center justify-center flex-1 h-full transition-all active:scale-90 ${
            activeTab === 'profile'
              ? 'text-rose-600'
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <div
            className={`w-6 h-6 rounded-full p-[1.5px] transition-all ${
              activeTab === 'profile'
                ? 'bg-rose-500 ring-2 ring-rose-300'
                : 'bg-transparent'
            }`}
          >
            <img
              src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80'}
              alt="Profile"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <span
            className={`text-[10px] mt-1 ${
              activeTab === 'profile' ? 'font-bold' : 'font-medium'
            }`}
          >
            Profile
          </span>
        </button>
      </div>
    </div>
  );
};
