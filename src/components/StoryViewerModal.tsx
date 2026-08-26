import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, MessageCircle, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { Story } from '../types';
import { useApp } from '../context/AppContext';
import { RelationshipBadge } from './RelationshipBadge';

interface StoryViewerModalProps {
  stories: Story[];
  initialStoryIndex: number;
  onClose: () => void;
}

export const StoryViewerModal: React.FC<StoryViewerModalProps> = ({
  stories,
  initialStoryIndex,
  onClose
}) => {
  const { markStorySeen, sendMessage, currentUser } = useApp();
  const [currentIndex, setCurrentIndex] = useState(initialStoryIndex);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [showHeartBurst, setShowHeartBurst] = useState(false);

  const currentStory = stories[currentIndex];

  useEffect(() => {
    if (currentStory) {
      markStorySeen(currentStory.id);
    }
    setProgress(0);
  }, [currentIndex, currentStory]);

  // Story progress timer
  useEffect(() => {
    if (isPaused || !currentStory) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          // Go to next story or close
          if (currentIndex < stories.length - 1) {
            setCurrentIndex((i) => i + 1);
            return 0;
          } else {
            onClose();
            return 100;
          }
        }
        return prev + 2; // 50 ticks = ~5 seconds total
      });
    }, 100);

    return () => clearInterval(interval);
  }, [currentIndex, isPaused, stories.length, currentStory, onClose]);

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
      setProgress(0);
    }
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentIndex < stories.length - 1) {
      setCurrentIndex((i) => i + 1);
      setProgress(0);
    } else {
      onClose();
    }
  };

  const handleHeartReact = () => {
    setShowHeartBurst(true);
    setTimeout(() => setShowHeartBurst(false), 900);
    if (currentStory && currentStory.userId !== currentUser?.id) {
      sendMessage(currentStory.userId, 'Loved your story! ❤️✨', 'heart');
    }
  };

  const handleSendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !currentStory) return;
    sendMessage(currentStory.userId, `Replied to your story: "${commentText.trim()}"`);
    setCommentText('');
    setShowHeartBurst(true);
    setTimeout(() => setShowHeartBurst(false), 800);
  };

  if (!currentStory) return null;

  return (
    <div
      id="story-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-0 md:p-4 select-none"
    >
      <div 
        className="relative w-full h-full md:max-w-md md:h-[88vh] md:max-h-[820px] bg-slate-950 md:rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between"
        onMouseDown={() => setIsPaused(true)}
        onMouseUp={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {/* Progress Bars */}
        <div className="absolute top-3 left-3 right-3 z-30 flex items-center gap-1.5">
          {stories.map((s, idx) => (
            <div key={s.id} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-rose-400 transition-all duration-100 ease-linear rounded-full"
                style={{
                  width:
                    idx < currentIndex
                      ? '100%'
                      : idx === currentIndex
                      ? `${progress}%`
                      : '0%'
                }}
              />
            </div>
          ))}
        </div>

        {/* Top Header */}
        <div className="absolute top-6 left-3 right-3 z-30 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src={currentStory.userAvatar}
              alt={currentStory.userName}
              className="w-10 h-10 rounded-full object-cover border-2 border-rose-400 ring-2 ring-black/40"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-white text-sm font-semibold drop-shadow-md">
                  {currentStory.userName}
                </span>
                <RelationshipBadge status={currentStory.userStatus} size="sm" />
              </div>
              <span className="text-white/70 text-xs">{currentStory.createdAt}</span>
            </div>
          </div>

          <button
            id="close-story-btn"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-black/40 text-white hover:bg-black/60 flex items-center justify-center transition-colors backdrop-blur-xs"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Story Media Background */}
        <div className="relative w-full h-full flex items-center justify-center bg-slate-900">
          <img
            src={currentStory.mediaUrl}
            alt="Story"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/50 pointer-events-none" />

          {/* Floating Heart burst animation */}
          <AnimatePresence>
            {showHeartBurst && (
              <motion.div
                initial={{ scale: 0.2, opacity: 0 }}
                animate={{ scale: 1.4, opacity: 1 }}
                exit={{ scale: 2, opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute z-40 text-7xl drop-shadow-2xl pointer-events-none"
              >
                💖
              </motion.div>
            )}
          </AnimatePresence>

          {/* Left / Right touch navigation zones */}
          <button
            id="story-prev-zone"
            onClick={handlePrev}
            className="absolute left-0 top-16 bottom-24 w-1/3 z-20 opacity-0 hover:opacity-20 flex items-center justify-start pl-2 transition-opacity"
          >
            <ChevronLeft className="w-10 h-10 text-white" />
          </button>
          <button
            id="story-next-zone"
            onClick={handleNext}
            className="absolute right-0 top-16 bottom-24 w-1/3 z-20 opacity-0 hover:opacity-20 flex items-center justify-end pr-2 transition-opacity"
          >
            <ChevronRight className="w-10 h-10 text-white" />
          </button>
        </div>

        {/* Bottom Caption & Interactive Reply Bar */}
        <div className="relative z-30 p-4 pb-6 space-y-3 bg-gradient-to-t from-black/95 to-transparent">
          {currentStory.caption && (
            <p className="text-white text-sm font-medium leading-snug drop-shadow-md px-1">
              {currentStory.caption}
            </p>
          )}

          <div className="flex items-center gap-2">
            <form onSubmit={handleSendComment} className="flex-1 relative">
              <input
                id="story-reply-input"
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder={`Reply to ${currentStory.userName.split(' ')[0]}...`}
                className="w-full pl-4 pr-10 py-2.5 bg-white/20 hover:bg-white/25 focus:bg-white/30 text-white placeholder-white/70 text-xs sm:text-sm rounded-full outline-hidden border border-white/30 backdrop-blur-md transition-all"
              />
              <button
                type="submit"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/80 hover:text-white"
              >
                <Sparkles className="w-4 h-4 text-rose-300" />
              </button>
            </form>

            <button
              id="story-heart-btn"
              onClick={handleHeartReact}
              className="w-10 h-10 rounded-full bg-rose-500/80 hover:bg-rose-500 text-white flex items-center justify-center transition-transform active:scale-90 shadow-lg shadow-rose-500/30"
              title="Send Love"
            >
              <Heart className="w-5 h-5 fill-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
