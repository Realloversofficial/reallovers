import React, { useState } from 'react';
import { Sparkles, Heart, Users, UserCheck, Flame, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StoriesBar } from './StoriesBar';
import { PostCard } from './PostCard';

interface FeedViewProps {
  onUserClick: (userId: string) => void;
}

type FeedFilter = 'all' | 'following' | 'couples' | 'singles' | 'milestones';

export const FeedView: React.FC<FeedViewProps> = ({ onUserClick }) => {
  const { posts, currentUser, setIsCreatePostOpen } = useApp();
  const [activeFilter, setActiveFilter] = useState<FeedFilter>('all');

  const filteredPosts = posts.filter((post) => {
    if (activeFilter === 'following') {
      return (
        currentUser?.following.includes(post.userId) ||
        post.userId === currentUser?.id
      );
    }
    if (activeFilter === 'couples') {
      return (
        post.userStatus === 'Married' ||
        post.userStatus === 'Engaged' ||
        post.userStatus === 'In a Relationship'
      );
    }
    if (activeFilter === 'singles') {
      return (
        post.userStatus === 'Single' ||
        post.userStatus === 'Searching for Love'
      );
    }
    if (activeFilter === 'milestones') {
      return Boolean(post.relationshipMilestone);
    }
    return true;
  });

  return (
    <div className="w-full pb-20">
      {/* Stories Section */}
      <StoriesBar />

      {/* Quick Composer Prompt */}
      <div className="px-4 py-3 bg-white border-b border-rose-100/70">
        <div 
          id="quick-post-prompt"
          onClick={() => setIsCreatePostOpen(true)}
          className="flex items-center gap-3 p-2.5 rounded-2xl bg-rose-50/50 hover:bg-rose-50 border border-rose-200/60 cursor-pointer transition-colors"
        >
          <img
            src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80'}
            alt="My Profile"
            className="w-9 h-9 rounded-full object-cover border border-rose-300"
          />
          <span className="text-xs sm:text-sm text-slate-500 font-medium">
            What romantic memory happened today? Share love...
          </span>
          <div className="ml-auto w-7 h-7 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-xs">
            <Plus className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Feed Filters */}
      <div className="sticky top-14 z-10 bg-white/90 backdrop-blur-md px-3 py-2 border-b border-rose-100/70 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 min-w-max">
          <button
            id="filter-all"
            onClick={() => setActiveFilter('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeFilter === 'all'
                ? 'bg-rose-500 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-rose-50 hover:text-rose-600'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            For You
          </button>

          <button
            id="filter-following"
            onClick={() => setActiveFilter('following')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeFilter === 'following'
                ? 'bg-rose-500 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-rose-50 hover:text-rose-600'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            Following
          </button>

          <button
            id="filter-couples"
            onClick={() => setActiveFilter('couples')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeFilter === 'couples'
                ? 'bg-rose-500 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-rose-50 hover:text-rose-600'
            }`}
          >
            <Heart className="w-3.5 h-3.5 fill-current text-rose-300" />
            Couples 💑
          </button>

          <button
            id="filter-singles"
            onClick={() => setActiveFilter('singles')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeFilter === 'singles'
                ? 'bg-rose-500 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-rose-50 hover:text-rose-600'
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            Singles 💫
          </button>

          <button
            id="filter-milestones"
            onClick={() => setActiveFilter('milestones')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeFilter === 'milestones'
                ? 'bg-rose-500 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-rose-50 hover:text-rose-600'
            }`}
          >
            <span className="text-xs">💍</span>
            Milestones
          </button>
        </div>
      </div>

      {/* Posts Feed */}
      <div className="p-3 max-w-xl mx-auto">
        {filteredPosts.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center border border-rose-100 shadow-xs my-6 space-y-3">
            <span className="text-4xl">💌</span>
            <h3 className="font-bold text-slate-800 text-base">No posts in this feed yet</h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Be the first to share a post or try switching to the "For You" feed!
            </p>
            <button
              onClick={() => setIsCreatePostOpen(true)}
              className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white text-xs font-semibold rounded-xl shadow-md shadow-rose-500/20 inline-flex items-center gap-1.5 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Create First Post
            </button>
          </div>
        ) : (
          filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} onUserClick={onUserClick} />
          ))
        )}
      </div>
    </div>
  );
};
