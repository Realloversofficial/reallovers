import React, { useState } from 'react';
import { 
  Search, 
  Sparkles, 
  MapPin, 
  UserPlus, 
  UserCheck, 
  Heart, 
  Filter,
  Flame,
  MessageCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RelationshipStatus } from '../types';
import { RelationshipBadge } from './RelationshipBadge';
import { PostCard } from './PostCard';

interface ExploreSearchViewProps {
  onUserClick: (userId: string) => void;
}

const STATUS_FILTERS: (RelationshipStatus | 'All')[] = [
  'All',
  'Single',
  'Searching for Love',
  'In a Relationship',
  'Engaged',
  'Married'
];

const POPULAR_TAGS = [
  'CoupleGoals',
  'Anniversary',
  'Proposal',
  'DateNight',
  'LoveStory',
  'WeddingVibes',
  'SingleLife',
  'Romance'
];

export const ExploreSearchView: React.FC<ExploreSearchViewProps> = ({ onUserClick }) => {
  const { users, posts, currentUser, toggleFollow, setActiveChatUserId, setActiveTab } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<RelationshipStatus | 'All'>('All');
  const [activeTabSection, setActiveTabSection] = useState<'users' | 'posts'>('users');

  // Filter Users
  const filteredUsers = users.filter((user) => {
    // Filter out current user from discover list
    if (user.id === currentUser?.id) return false;

    const matchesStatus =
      selectedStatus === 'All' || user.relationshipStatus === selectedStatus;

    const q = searchQuery.toLowerCase().trim();
    if (!q) return matchesStatus;

    const matchesQuery =
      user.name.toLowerCase().includes(q) ||
      user.username.toLowerCase().includes(q) ||
      user.bio.toLowerCase().includes(q) ||
      user.location.toLowerCase().includes(q) ||
      user.relationshipStatus.toLowerCase().includes(q) ||
      (user.partnerName && user.partnerName.toLowerCase().includes(q));

    return matchesStatus && matchesQuery;
  });

  // Filter Posts
  const filteredPosts = posts.filter((post) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) {
      if (selectedStatus === 'All') return true;
      return post.userStatus === selectedStatus;
    }

    const matchesQuery =
      post.content.toLowerCase().includes(q) ||
      post.userName.toLowerCase().includes(q) ||
      post.userUsername.toLowerCase().includes(q) ||
      (post.relationshipMilestone && post.relationshipMilestone.toLowerCase().includes(q)) ||
      (post.location && post.location.toLowerCase().includes(q)) ||
      post.tags.some((tag) => tag.toLowerCase().includes(q));

    if (selectedStatus === 'All') return matchesQuery;
    return matchesQuery && post.userStatus === selectedStatus;
  });

  const handleStartChat = (e: React.MouseEvent, targetUserId: string) => {
    e.stopPropagation();
    setActiveChatUserId(targetUserId);
    setActiveTab('messages');
  };

  return (
    <div className="w-full pb-20 max-w-xl mx-auto">
      {/* Top Search Bar */}
      <div className="sticky top-14 z-10 bg-white/95 backdrop-blur-md px-4 py-3 border-b border-rose-100/70 space-y-3">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            id="explore-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lovers, hashtags (#CoupleGoals), locations..."
            className="w-full pl-10 pr-4 py-2.5 bg-rose-50/50 hover:bg-rose-50 focus:bg-white text-xs sm:text-sm text-slate-800 rounded-2xl border border-rose-200 focus:outline-hidden focus:ring-2 focus:ring-rose-400 placeholder-slate-400 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-slate-600"
            >
              Clear
            </button>
          )}
        </div>

        {/* Relationship Status Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {STATUS_FILTERS.map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedStatus === status
                  ? 'bg-rose-500 text-white shadow-xs'
                  : 'bg-slate-100 hover:bg-rose-50 text-slate-600'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Popular Tags */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5">
          <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1 shrink-0">
            <Sparkles className="w-3 h-3 text-rose-500" />
            Trending:
          </span>
          {POPULAR_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setSearchQuery(tag)}
              className="text-[11px] px-2.5 py-0.5 bg-white border border-rose-200/70 hover:border-rose-400 text-rose-600 rounded-full font-medium shrink-0 transition-colors"
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {/* Sub-Tabs: Discover People vs Love Moments */}
      <div className="px-4 pt-3 flex items-center justify-between border-b border-rose-100 bg-white">
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTabSection('users')}
            className={`pb-2.5 text-xs sm:text-sm font-bold transition-colors border-b-2 ${
              activeTabSection === 'users'
                ? 'text-rose-600 border-rose-600'
                : 'text-slate-500 border-transparent hover:text-slate-800'
            }`}
          >
            Lovers & Couples ({filteredUsers.length})
          </button>

          <button
            onClick={() => setActiveTabSection('posts')}
            className={`pb-2.5 text-xs sm:text-sm font-bold transition-colors border-b-2 ${
              activeTabSection === 'posts'
                ? 'text-rose-600 border-rose-600'
                : 'text-slate-500 border-transparent hover:text-slate-800'
            }`}
          >
            Love Posts ({filteredPosts.length})
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-3 space-y-3">
        {activeTabSection === 'users' ? (
          filteredUsers.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 text-center border border-rose-100 shadow-xs my-4 space-y-2">
              <span className="text-3xl">🔍</span>
              <p className="text-sm font-bold text-slate-800">No lovers match your search</p>
              <p className="text-xs text-slate-500">
                Try searching for different keywords or clear the relationship filter.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredUsers.map((user) => {
                const isFollowing = currentUser?.following.includes(user.id);
                return (
                  <div
                    key={user.id}
                    id={`explore-user-${user.id}`}
                    onClick={() => onUserClick(user.id)}
                    className="w-full bg-white rounded-2xl p-4 border border-rose-100 shadow-2xs hover:shadow-md transition-all cursor-pointer group flex flex-col gap-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={user.avatar}
                          alt={user.name}
                          className="w-13 h-13 rounded-full object-cover border-2 border-rose-200 group-hover:border-rose-400 transition-colors shadow-2xs shrink-0"
                        />
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-slate-800 text-sm group-hover:text-rose-600 transition-colors">
                              {user.name}
                            </span>
                            <RelationshipBadge status={user.relationshipStatus} size="sm" />
                          </div>
                          <p className="text-xs text-slate-400">@{user.username}</p>
                          <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-0.5">
                            <MapPin className="w-3 h-3 text-rose-500" />
                            <span>{user.location}</span>
                          </div>
                        </div>
                      </div>

                      {/* Follow & Message Buttons */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={(e) => handleStartChat(e, user.id)}
                          className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 transition-colors"
                          title="Message"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </button>

                        <button
                          id={`follow-btn-${user.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFollow(user.id);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                            isFollowing
                              ? 'bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-600'
                              : 'bg-rose-500 hover:bg-rose-600 text-white shadow-xs'
                          }`}
                        >
                          {isFollowing ? (
                            <>
                              <UserCheck className="w-3.5 h-3.5" />
                              Following
                            </>
                          ) : (
                            <>
                              <UserPlus className="w-3.5 h-3.5" />
                              Follow
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Bio */}
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {user.bio}
                    </p>

                    {/* Tags / Partner */}
                    {user.partnerName && (
                      <div className="text-[11px] font-medium text-rose-600 bg-rose-50/80 px-2.5 py-1 rounded-xl w-fit flex items-center gap-1">
                        <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
                        In love with {user.partnerName}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )
        ) : (
          filteredPosts.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 text-center border border-rose-100 shadow-xs my-4 space-y-2">
              <span className="text-3xl">✨</span>
              <p className="text-sm font-bold text-slate-800">No love posts match your search</p>
              <p className="text-xs text-slate-500">
                Try searching for different tags or milestones.
              </p>
            </div>
          ) : (
            filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} onUserClick={onUserClick} />
            ))
          )
        )}
      </div>
    </div>
  );
};
