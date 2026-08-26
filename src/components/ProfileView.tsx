import React, { useState } from 'react';
import { 
  MapPin, 
  Calendar, 
  Heart, 
  Sparkles, 
  Edit3, 
  MessageCircle, 
  UserCheck, 
  UserPlus, 
  Globe, 
  Bookmark, 
  Grid, 
  Flame, 
  ArrowLeft,
  Users,
  CheckCircle2,
  Share2,
  RefreshCw,
  LogOut
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RelationshipBadge } from './RelationshipBadge';
import { PostCard } from './PostCard';
import { EditProfileModal } from './EditProfileModal';

interface ProfileViewProps {
  userId?: string | null;
  onUserClick: (userId: string) => void;
  onBack?: () => void;
}

type ProfileTab = 'posts' | 'milestones' | 'liked' | 'saved';

export const ProfileView: React.FC<ProfileViewProps> = ({ userId, onUserClick, onBack }) => {
  const { 
    currentUser, 
    users, 
    posts, 
    toggleFollow, 
    setActiveChatUserId, 
    setActiveTab, 
    setIsSwitchAccountOpen,
    setIsAuthModalOpen
  } = useApp();

  const [activeTabSection, setActiveTabSection] = useState<ProfileTab>('posts');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [showFollowersModal, setShowFollowersModal] = useState<'followers' | 'following' | null>(null);

  const targetUser = userId ? users.find((u) => u.id === userId) || currentUser : currentUser;

  if (!targetUser) return null;

  const isSelf = currentUser?.id === targetUser.id;
  const isFollowing = currentUser?.following.includes(targetUser.id) || false;

  // Filter user posts
  const userPosts = posts.filter((p) => p.userId === targetUser.id);
  const milestonePosts = userPosts.filter((p) => Boolean(p.relationshipMilestone));
  const likedPosts = posts.filter((p) => p.likes.includes(targetUser.id));
  const savedPosts = isSelf ? posts.filter((p) => p.savedBy?.includes(targetUser.id)) : [];

  const handlePartnerClick = () => {
    if (targetUser.partnerId) {
      onUserClick(targetUser.partnerId);
    } else if (targetUser.partnerName) {
      // Find user matching partnerName
      const match = users.find(
        (u) => u.name.toLowerCase() === targetUser.partnerName?.toLowerCase()
      );
      if (match) onUserClick(match.id);
    }
  };

  const handleMessageUser = () => {
    setActiveChatUserId(targetUser.id);
    setActiveTab('messages');
  };

  const getDisplayedPosts = () => {
    switch (activeTabSection) {
      case 'posts':
        return userPosts;
      case 'milestones':
        return milestonePosts;
      case 'liked':
        return likedPosts;
      case 'saved':
        return savedPosts;
      default:
        return userPosts;
    }
  };

  const displayedPosts = getDisplayedPosts();

  return (
    <div className="w-full pb-20 max-w-xl mx-auto bg-slate-50/50 min-h-screen">
      {/* Top Bar for foreign profile with Back button */}
      {!isSelf && onBack && (
        <div className="bg-white px-4 py-2.5 border-b border-rose-100 flex items-center justify-between sticky top-14 z-20">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-rose-600"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <span className="text-xs font-bold text-slate-800">@{targetUser.username}</span>
          <div className="w-8" />
        </div>
      )}

      {/* Profile Header Canvas */}
      <div className="bg-white border-b border-rose-100 shadow-2xs">
        {/* Cover Photo */}
        <div className="relative h-36 sm:h-44 w-full bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300 overflow-hidden">
          {targetUser.coverImage ? (
            <img
              src={targetUser.coverImage}
              alt="Cover"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-tr from-rose-500 to-pink-500 opacity-90" />
          )}
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Avatar & Action Buttons Bar */}
        <div className="px-4 pb-4 relative">
          <div className="flex items-end justify-between -mt-12 mb-3">
            {/* Avatar with Status Ring */}
            <div className="relative">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-white shadow-lg shadow-black/10">
                <img
                  src={targetUser.avatar}
                  alt={targetUser.name}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <div className="absolute bottom-1 right-1">
                <RelationshipBadge status={targetUser.relationshipStatus} size="sm" showIcon={true} />
              </div>
            </div>

            {/* Profile Action Buttons */}
            <div className="flex items-center gap-2">
              {isSelf ? (
                <>
                  <button
                    id="edit-profile-btn"
                    onClick={() => setIsEditModalOpen(true)}
                    className="px-3.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold border border-rose-200 flex items-center gap-1.5 transition-colors shadow-2xs"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit Profile
                  </button>

                  <button
                    id="switch-persona-btn"
                    onClick={() => setIsSwitchAccountOpen(true)}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                    title="Switch Demo Lover Persona"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={handleMessageUser}
                    className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 transition-colors"
                    title="Message"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => toggleFollow(targetUser.id)}
                    className={`px-4 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                      isFollowing
                        ? 'bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-600 border border-slate-200'
                        : 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-md shadow-rose-500/25'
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
                </>
              )}
            </div>
          </div>

          {/* User Details */}
          <div className="space-y-2">
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-xl font-bold text-slate-900">{targetUser.name}</h1>
                {targetUser.isVerified && (
                  <CheckCircle2 className="w-4 h-4 text-rose-500 fill-rose-100" />
                )}
              </div>
              <p className="text-xs text-slate-500 font-medium">@{targetUser.username}</p>
            </div>

            {/* Partner Connection Banner */}
            {targetUser.partnerName && (
              <div
                onClick={handlePartnerClick}
                className="p-2.5 rounded-2xl bg-gradient-to-r from-rose-50 via-pink-50 to-rose-50 border border-rose-200/80 flex items-center justify-between cursor-pointer hover:border-rose-400 transition-all group"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-rose-900">
                  <span className="text-base">
                    {targetUser.relationshipStatus === 'Married'
                      ? '👰🤵'
                      : targetUser.relationshipStatus === 'Engaged'
                      ? '💍'
                      : '❤️'}
                  </span>
                  <span>
                    {targetUser.relationshipStatus === 'Married' && 'Married to'}
                    {targetUser.relationshipStatus === 'Engaged' && 'Engaged to'}
                    {targetUser.relationshipStatus === 'In a Relationship' && 'In a relationship with'}{' '}
                    <span className="text-rose-600 underline group-hover:text-rose-700">
                      {targetUser.partnerName}
                    </span>
                  </span>
                </div>

                {targetUser.loveStreakDays && (
                  <span className="text-[11px] font-bold bg-white text-rose-600 px-2 py-0.5 rounded-full border border-rose-200 flex items-center gap-1">
                    <Flame className="w-3 h-3 text-amber-500 fill-amber-500" />
                    {targetUser.loveStreakDays} days
                  </span>
                )}
              </div>
            )}

            {/* Bio */}
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pt-0.5">
              {targetUser.bio}
            </p>

            {/* Location, Anniversary, Website */}
            <div className="flex items-center gap-x-4 gap-y-1.5 flex-wrap text-xs text-slate-500 pt-1">
              <div className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-rose-500" />
                <span>{targetUser.location}</span>
              </div>

              {targetUser.anniversaryDate && (
                <div className="flex items-center gap-1 text-rose-700 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-rose-500" />
                  <span>Anniversary: {targetUser.anniversaryDate}</span>
                </div>
              )}

              {targetUser.website && (
                <div className="flex items-center gap-1 text-rose-600 hover:underline">
                  <Globe className="w-3.5 h-3.5" />
                  <a href={targetUser.website} target="_blank" rel="noreferrer">
                    {targetUser.website.replace('https://', '')}
                  </a>
                </div>
              )}
            </div>

            {/* Interests Chips */}
            {targetUser.interests && targetUser.interests.length > 0 && (
              <div className="flex items-center gap-1.5 flex-wrap pt-1">
                {targetUser.interests.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Stats Row */}
            <div className="flex items-center gap-6 pt-3 border-t border-slate-100">
              <div className="text-center sm:text-left">
                <span className="font-bold text-sm text-slate-900 block">
                  {userPosts.length}
                </span>
                <span className="text-[11px] text-slate-500">Love Posts</span>
              </div>

              <button
                onClick={() => setShowFollowersModal('followers')}
                className="text-center sm:text-left group"
              >
                <span className="font-bold text-sm text-slate-900 block group-hover:text-rose-600">
                  {targetUser.followers.length}
                </span>
                <span className="text-[11px] text-slate-500 group-hover:underline">
                  Followers
                </span>
              </button>

              <button
                onClick={() => setShowFollowersModal('following')}
                className="text-center sm:text-left group"
              >
                <span className="font-bold text-sm text-slate-900 block group-hover:text-rose-600">
                  {targetUser.following.length}
                </span>
                <span className="text-[11px] text-slate-500 group-hover:underline">
                  Following
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Profile Tabs */}
        <div className="flex border-t border-rose-100 bg-white">
          <button
            id="tab-user-posts"
            onClick={() => setActiveTabSection('posts')}
            className={`flex-1 py-3 text-xs font-bold flex items-center justify-center gap-1.5 transition-all border-b-2 ${
              activeTabSection === 'posts'
                ? 'text-rose-600 border-rose-600 bg-rose-50/20'
                : 'text-slate-500 border-transparent hover:text-slate-800'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            Posts ({userPosts.length})
          </button>

          <button
            id="tab-user-milestones"
            onClick={() => setActiveTabSection('milestones')}
            className={`flex-1 py-3 text-xs font-bold flex items-center justify-center gap-1.5 transition-all border-b-2 ${
              activeTabSection === 'milestones'
                ? 'text-rose-600 border-rose-600 bg-rose-50/20'
                : 'text-slate-500 border-transparent hover:text-slate-800'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Milestones ({milestonePosts.length})
          </button>

          <button
            id="tab-user-liked"
            onClick={() => setActiveTabSection('liked')}
            className={`flex-1 py-3 text-xs font-bold flex items-center justify-center gap-1.5 transition-all border-b-2 ${
              activeTabSection === 'liked'
                ? 'text-rose-600 border-rose-600 bg-rose-50/20'
                : 'text-slate-500 border-transparent hover:text-slate-800'
            }`}
          >
            <Heart className="w-3.5 h-3.5 text-rose-500" />
            Liked ({likedPosts.length})
          </button>

          {isSelf && (
            <button
              id="tab-user-saved"
              onClick={() => setActiveTabSection('saved')}
              className={`flex-1 py-3 text-xs font-bold flex items-center justify-center gap-1.5 transition-all border-b-2 ${
                activeTabSection === 'saved'
                  ? 'text-rose-600 border-rose-600 bg-rose-50/20'
                  : 'text-slate-500 border-transparent hover:text-slate-800'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              Saved ({savedPosts.length})
            </button>
          )}
        </div>
      </div>

      {/* Tab Posts Grid/Feed */}
      <div className="p-3 space-y-3">
        {displayedPosts.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center border border-rose-100 shadow-xs my-4 space-y-2">
            <span className="text-3xl">🌸</span>
            <p className="text-sm font-bold text-slate-800">
              No {activeTabSection} to display yet
            </p>
            <p className="text-xs text-slate-500">
              {isSelf
                ? 'Share your thoughts or like romantic moments from your feed.'
                : `${targetUser.name} has not added any ${activeTabSection} yet.`}
            </p>
          </div>
        ) : (
          displayedPosts.map((post) => (
            <PostCard key={post.id} post={post} onUserClick={onUserClick} />
          ))
        )}
      </div>

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <EditProfileModal onClose={() => setIsEditModalOpen(false)} />
      )}

      {/* Followers / Following List Modal */}
      {showFollowersModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-xs bg-white rounded-3xl p-4 shadow-2xl border border-rose-100 flex flex-col max-h-[70vh]">
            <div className="flex items-center justify-between pb-3 border-b border-rose-100">
              <h3 className="font-bold text-slate-800 text-sm capitalize">
                {showFollowersModal} ({showFollowersModal === 'followers' ? targetUser.followers.length : targetUser.following.length})
              </h3>
              <button
                onClick={() => setShowFollowersModal(null)}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800"
              >
                Close
              </button>
            </div>

            <div className="py-2 overflow-y-auto space-y-2">
              {(showFollowersModal === 'followers'
                ? targetUser.followers
                : targetUser.following
              ).map((fId) => {
                const fUser = users.find((u) => u.id === fId);
                if (!fUser) return null;
                return (
                  <div
                    key={fUser.id}
                    onClick={() => {
                      setShowFollowersModal(null);
                      onUserClick(fUser.id);
                    }}
                    className="flex items-center justify-between p-2 rounded-xl hover:bg-rose-50/50 cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <img
                        src={fUser.avatar}
                        alt={fUser.name}
                        className="w-9 h-9 rounded-full object-cover border border-rose-300"
                      />
                      <div>
                        <span className="font-bold text-xs text-slate-800 block">
                          {fUser.name}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          @{fUser.username}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
