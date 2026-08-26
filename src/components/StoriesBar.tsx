import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StoryViewerModal } from './StoryViewerModal';
import { CreateStoryModal } from './CreateStoryModal';

export const StoriesBar: React.FC = () => {
  const { stories, currentUser, isCreateStoryOpen, setIsCreateStoryOpen } = useApp();
  const [selectedStoryIndex, setSelectedStoryIndex] = useState<number | null>(null);

  // Group stories or display list
  const activeStories = stories;

  return (
    <>
      <div className="w-full bg-white border-b border-rose-100/80 py-3 px-3 overflow-x-auto no-scrollbar shadow-xs">
        <div className="flex items-center gap-3.5 min-w-max px-1">
          {/* Add story item */}
          <div className="flex flex-col items-center gap-1.5 cursor-pointer group">
            <div
              id="add-story-trigger"
              onClick={() => setIsCreateStoryOpen(true)}
              className="relative w-16 h-16 rounded-full p-0.5 border-2 border-dashed border-rose-300 group-hover:border-rose-500 transition-colors flex items-center justify-center bg-rose-50/50"
            >
              <img
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80'}
                alt="My Story"
                className="w-full h-full rounded-full object-cover group-hover:scale-95 transition-transform"
              />
              <div className="absolute bottom-0 right-0 w-5 h-5 bg-gradient-to-tr from-rose-600 to-pink-500 rounded-full flex items-center justify-center text-white ring-2 ring-white shadow-xs">
                <Plus className="w-3.5 h-3.5 stroke-[3]" />
              </div>
            </div>
            <span className="text-[11px] font-medium text-slate-700 truncate max-w-[68px]">
              Your Story
            </span>
          </div>

          {/* Active Stories */}
          {activeStories.map((story, index) => {
            const isSeen = currentUser ? story.seenBy.includes(currentUser.id) : false;
            return (
              <div
                key={story.id}
                id={`story-item-${story.id}`}
                onClick={() => setSelectedStoryIndex(index)}
                className="flex flex-col items-center gap-1.5 cursor-pointer group"
              >
                <div
                  className={`w-16 h-16 rounded-full p-[2.5px] transition-all transform group-hover:scale-105 active:scale-95 ${
                    isSeen
                      ? 'bg-slate-300'
                      : 'bg-gradient-to-tr from-rose-500 via-pink-500 to-amber-400 shadow-sm shadow-rose-400/30'
                  }`}
                >
                  <div className="w-full h-full rounded-full p-[2px] bg-white">
                    <img
                      src={story.userAvatar}
                      alt={story.userName}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                </div>
                <span className="text-[11px] font-medium text-slate-700 truncate max-w-[68px]">
                  {story.userName.split(' ')[0]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Story Viewer Modal */}
      {selectedStoryIndex !== null && (
        <StoryViewerModal
          stories={activeStories}
          initialStoryIndex={selectedStoryIndex}
          onClose={() => setSelectedStoryIndex(null)}
        />
      )}

      {/* Create Story Modal */}
      {isCreateStoryOpen && (
        <CreateStoryModal onClose={() => setIsCreateStoryOpen(false)} />
      )}
    </>
  );
};
