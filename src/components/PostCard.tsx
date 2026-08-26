import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Bookmark, 
  MoreHorizontal, 
  MapPin, 
  Trash2, 
  Send, 
  Sparkles,
  Link,
  Check
} from 'lucide-react';
import { Post } from '../types';
import { useApp } from '../context/AppContext';
import { RelationshipBadge } from './RelationshipBadge';

interface PostCardProps {
  post: Post;
  onUserClick?: (userId: string) => void;
}

export const PostCard: React.FC<PostCardProps> = ({ post, onUserClick }) => {
  const { 
    currentUser, 
    likePost, 
    addComment, 
    deletePost, 
    sharePost, 
    toggleSavePost,
    users
  } = useApp();

  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const [showHeartAnimation, setShowHeartAnimation] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isLiked = currentUser ? post.likes.includes(currentUser.id) : false;
  const isSaved = currentUser ? post.savedBy?.includes(currentUser.id) : false;
  const isAuthor = currentUser?.id === post.userId;

  const authorUser = users.find((u) => u.id === post.userId);

  const handleDoubleTap = () => {
    if (!isLiked) {
      likePost(post.id);
    }
    setShowHeartAnimation(true);
    setTimeout(() => setShowHeartAnimation(false), 900);
  };

  const handleLike = () => {
    likePost(post.id);
    if (!isLiked) {
      setShowHeartAnimation(true);
      setTimeout(() => setShowHeartAnimation(false), 900);
    }
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    addComment(post.id, commentInput.trim());
    setCommentInput('');
  };

  const handleQuickEmoji = (emoji: string) => {
    setCommentInput((prev) => prev + emoji);
  };

  const handleCopyLink = () => {
    navigator.clipboard?.writeText?.(window.location.href);
    setIsCopied(true);
    sharePost(post.id);
    setTimeout(() => {
      setIsCopied(false);
      setIsShareModalOpen(false);
    }, 1500);
  };

  return (
    <div
      id={`post-card-${post.id}`}
      className="w-full bg-white rounded-3xl border border-rose-100/90 shadow-xs hover:shadow-md transition-shadow overflow-hidden mb-4"
    >
      {/* Milestone Header Banner if present */}
      {post.relationshipMilestone && (
        <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 px-4 py-2 text-white flex items-center justify-between text-xs font-semibold tracking-wide">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{post.relationshipMilestone}</span>
          </div>
          <span className="text-[11px] bg-white/20 px-2 py-0.5 rounded-full font-normal">
            Milestone
          </span>
        </div>
      )}

      {/* Author Bar */}
      <div className="p-4 flex items-center justify-between">
        <div 
          onClick={() => onUserClick?.(post.userId)}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative">
            <img
              src={post.userAvatar}
              alt={post.userName}
              className="w-11 h-11 rounded-full object-cover border-2 border-rose-200 group-hover:border-rose-400 transition-colors"
            />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-slate-800 text-sm group-hover:text-rose-600 transition-colors">
                {post.userName}
              </span>
              <RelationshipBadge status={post.userStatus} size="sm" />
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
              <span>@{post.userUsername}</span>
              {post.taggedPartnerName && (
                <>
                  <span>•</span>
                  <span className="text-rose-600 font-medium truncate max-w-[130px]">
                    with {post.taggedPartnerName} ❤️
                  </span>
                </>
              )}
              <span>•</span>
              <span>{post.createdAt}</span>
            </div>
          </div>
        </div>

        {/* Action Menu */}
        <div className="relative">
          <button
            id={`post-menu-btn-${post.id}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>

          {isMenuOpen && (
            <div className="absolute right-0 top-10 w-44 bg-white rounded-2xl shadow-xl border border-slate-100 py-1.5 z-20 text-xs">
              <button
                onClick={() => {
                  handleCopyLink();
                  setIsMenuOpen(false);
                }}
                className="w-full px-3.5 py-2 text-left text-slate-700 hover:bg-rose-50 hover:text-rose-600 flex items-center gap-2"
              >
                <Link className="w-3.5 h-3.5" />
                Copy Post Link
              </button>
              {isAuthor && (
                <button
                  onClick={() => {
                    deletePost(post.id);
                    setIsMenuOpen(false);
                  }}
                  className="w-full px-3.5 py-2 text-left text-red-600 hover:bg-red-50 flex items-center gap-2 border-t border-slate-100"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete Post
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Post Text Content */}
      <div className="px-4 pb-3">
        <p className="text-slate-800 text-sm leading-relaxed whitespace-pre-line font-normal">
          {post.content}
        </p>

        {/* Tags & Location */}
        <div className="mt-2.5 flex items-center gap-2 flex-wrap text-xs">
          {post.feelings && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 font-medium border border-rose-100">
              {post.feelings}
            </span>
          )}
          {post.location && (
            <span className="inline-flex items-center gap-1 text-slate-500">
              <MapPin className="w-3 h-3 text-rose-500" />
              {post.location}
            </span>
          )}
          {post.tags?.map((tag, idx) => (
            <span key={idx} className="text-rose-600 font-medium hover:underline cursor-pointer">
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Post Media (with double-tap gesture) */}
      {post.mediaUrls && post.mediaUrls.length > 0 && (
        <div
          onDoubleClick={handleDoubleTap}
          className="relative w-full bg-slate-900 overflow-hidden cursor-pointer select-none"
        >
          <img
            src={post.mediaUrls[0]}
            alt="Romantic moment"
            className="w-full max-h-[460px] object-cover hover:scale-[1.01] transition-transform duration-300"
          />

          {/* Double Tap Heart Animation */}
          <AnimatePresence>
            {showHeartAnimation && (
              <motion.div
                initial={{ scale: 0.2, opacity: 0 }}
                animate={{ scale: 1.3, opacity: 1 }}
                exit={{ scale: 2, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <div className="w-24 h-24 bg-rose-500/90 rounded-full flex items-center justify-center text-white shadow-2xl shadow-rose-600/50 backdrop-blur-xs">
                  <Heart className="w-14 h-14 fill-white" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Post Action Buttons */}
      <div className="px-4 py-3 border-t border-rose-50 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Like */}
          <button
            id={`like-btn-${post.id}`}
            onClick={handleLike}
            className="flex items-center gap-1.5 group active:scale-95 transition-transform"
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                isLiked
                  ? 'fill-rose-500 text-rose-500 animate-pulse-heart'
                  : 'text-slate-600 group-hover:text-rose-500'
              }`}
            />
            <span
              className={`text-xs font-semibold ${
                isLiked ? 'text-rose-600' : 'text-slate-700'
              }`}
            >
              {post.likes.length}
            </span>
          </button>

          {/* Comments */}
          <button
            id={`comment-toggle-${post.id}`}
            onClick={() => setIsCommentsOpen(!isCommentsOpen)}
            className="flex items-center gap-1.5 text-slate-700 hover:text-rose-600 transition-colors group"
          >
            <MessageCircle className="w-5 h-5 text-slate-600 group-hover:text-rose-500" />
            <span className="text-xs font-semibold">{post.comments.length}</span>
          </button>

          {/* Share */}
          <button
            id={`share-btn-${post.id}`}
            onClick={() => setIsShareModalOpen(true)}
            className="flex items-center gap-1.5 text-slate-700 hover:text-rose-600 transition-colors group"
          >
            <Share2 className="w-4.5 h-4.5 text-slate-600 group-hover:text-rose-500" />
            <span className="text-xs font-semibold">{post.sharesCount}</span>
          </button>
        </div>

        {/* Save */}
        <button
          id={`save-btn-${post.id}`}
          onClick={() => toggleSavePost(post.id)}
          className="text-slate-600 hover:text-rose-600 transition-colors p-1"
        >
          <Bookmark
            className={`w-5 h-5 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`}
          />
        </button>
      </div>

      {/* Inline Comments Section */}
      {isCommentsOpen && (
        <div className="px-4 pb-4 pt-1 bg-rose-50/30 border-t border-rose-100/60 space-y-3">
          {/* Comments List */}
          <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
            {post.comments.length === 0 ? (
              <p className="text-xs text-slate-400 italic py-2 text-center">
                Be the first to leave a sweet comment 💬❤️
              </p>
            ) : (
              post.comments.map((comment) => (
                <div key={comment.id} className="flex items-start gap-2.5 text-xs">
                  <img
                    src={comment.userAvatar}
                    alt={comment.userName}
                    className="w-7 h-7 rounded-full object-cover shrink-0 mt-0.5 border border-rose-200"
                  />
                  <div className="flex-1 bg-white p-2.5 rounded-2xl border border-rose-100 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800">
                        {comment.userName}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {comment.createdAt}
                      </span>
                    </div>
                    <p className="text-slate-700 mt-1 leading-relaxed">
                      {comment.text}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Quick Emoji Bar */}
          <div className="flex items-center gap-2 pt-1">
            {['❤️', '💍', '🥂', '🌹', '😍', '✨'].map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => handleQuickEmoji(emoji)}
                className="text-sm hover:scale-125 transition-transform active:scale-95"
              >
                {emoji}
              </button>
            ))}
          </div>

          {/* Add Comment Input */}
          <form onSubmit={handleCommentSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
              placeholder="Write a sweet comment..."
              className="flex-1 px-3.5 py-2 bg-white text-xs text-slate-800 rounded-full border border-rose-200 focus:outline-hidden focus:ring-2 focus:ring-rose-400 placeholder-slate-400"
            />
            <button
              type="submit"
              disabled={!commentInput.trim()}
              className="w-8 h-8 rounded-full bg-rose-500 hover:bg-rose-600 disabled:opacity-40 text-white flex items-center justify-center transition-colors shadow-xs"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Share Modal */}
      {isShareModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-xs bg-white rounded-3xl p-5 shadow-2xl border border-rose-100 space-y-4">
            <div className="text-center">
              <span className="text-3xl">💌</span>
              <h3 className="font-bold text-slate-800 text-base mt-1">
                Share this Love Post
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Spread the love with your friends & partner
              </p>
            </div>

            <button
              onClick={handleCopyLink}
              className="w-full py-2.5 px-4 bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors border border-rose-200"
            >
              {isCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Link className="w-4 h-4" />}
              {isCopied ? 'Link Copied to Clipboard!' : 'Copy Link'}
            </button>

            <button
              onClick={() => setIsShareModalOpen(false)}
              className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-slate-700"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
