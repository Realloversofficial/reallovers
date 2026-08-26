import React, { useState, useRef } from 'react';
import { 
  X, 
  Image as ImageIcon, 
  Upload, 
  MapPin, 
  Heart, 
  Sparkles, 
  Tag, 
  Smile, 
  Trash2 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRESET_PHOTO_OPTIONS } from '../data/seedData';
import { RelationshipBadge } from './RelationshipBadge';

interface CreatePostModalProps {
  onClose: () => void;
}

const FEELINGS_LIST = [
  'In Love 🥰',
  'Blessed ✨',
  'Grateful 💖',
  'Excited 🥂',
  'Romantic 🌹',
  'Peaceful 🌿',
  'Adventurous 🚗',
  'Cozy ☕'
];

const MILESTONES_LIST = [
  'Said YES! 💍✨',
  'Just Married 👰🤵',
  '1st Anniversary 🎉',
  '2nd Anniversary 🥂',
  '5th Anniversary 💖',
  'First Date Anniversary ❤️',
  'First Home Together 🏡',
  'Baby on the Way 🍼✨',
  'Spontaneous Roadtrip 🚗🌅'
];

export const CreatePostModal: React.FC<CreatePostModalProps> = ({ onClose }) => {
  const { currentUser, createPost, users } = useApp();

  const [content, setContent] = useState('');
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(PRESET_PHOTO_OPTIONS[0].url);
  const [showPhotoPicker, setShowPhotoPicker] = useState(false);
  const [selectedFeeling, setSelectedFeeling] = useState<string>('In Love 🥰');
  const [selectedMilestone, setSelectedMilestone] = useState<string>('');
  const [partnerName, setPartnerName] = useState<string>(currentUser?.partnerName || '');
  const [location, setLocation] = useState<string>(currentUser?.location || '');
  const [tagsText, setTagsText] = useState('CoupleGoals, RealLovers');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setSelectedPhoto(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    const parsedTags = tagsText
      .split(',')
      .map((t) => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    createPost({
      content: content.trim(),
      mediaUrls: selectedPhoto ? [selectedPhoto] : undefined,
      taggedPartnerName: partnerName.trim() || undefined,
      relationshipMilestone: selectedMilestone.trim() || undefined,
      location: location.trim() || undefined,
      feelings: selectedFeeling ? `Feeling ${selectedFeeling}` : undefined,
      tags: parsedTags.length > 0 ? parsedTags : ['RealLovers', 'LoveStory']
    });
  };

  if (!currentUser) return null;

  return (
    <div
      id="create-post-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 overflow-y-auto"
    >
      <div className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl border border-rose-100 flex flex-col my-auto max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-rose-100 bg-rose-50/50">
          <div className="flex items-center gap-2">
            <span className="text-xl">✍️</span>
            <h2 className="font-bold text-slate-800 text-lg">Share Love Moment</h2>
          </div>
          <button
            id="close-create-post"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-200/70 hover:bg-slate-300 flex items-center justify-center text-slate-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-4">
          {/* Author Info */}
          <div className="flex items-center gap-3">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-11 h-11 rounded-full object-cover border-2 border-rose-300 shadow-2xs"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-800 text-sm">{currentUser.name}</span>
                <RelationshipBadge status={currentUser.relationshipStatus} size="sm" />
              </div>
              <span className="text-xs text-slate-500">Sharing with RealLovers community</span>
            </div>
          </div>

          {/* Text Content */}
          <div>
            <textarea
              id="post-content-input"
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What romantic moment or sweet memory happened today? Share your love story..."
              className="w-full p-3.5 text-sm bg-rose-50/30 border border-rose-100 rounded-2xl focus:ring-2 focus:ring-rose-400 focus:bg-white outline-hidden text-slate-800 placeholder-slate-400 resize-none"
              required
            />
          </div>

          {/* Photo Preview & Options */}
          {selectedPhoto && (
            <div className="relative w-full h-48 bg-slate-900 rounded-2xl overflow-hidden border border-rose-200 shadow-sm group">
              <img
                src={selectedPhoto}
                alt="Selected"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-2 right-2 p-1.5 bg-black/60 hover:bg-red-600 text-white rounded-full transition-colors"
                title="Remove photo"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Photo Presets Drawer */}
          {showPhotoPicker && (
            <div className="p-3 bg-rose-50/60 rounded-2xl border border-rose-200/80 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-rose-800">Select Romantic Photo</span>
                <button
                  type="button"
                  onClick={() => setShowPhotoPicker(false)}
                  className="text-xs text-slate-500 hover:text-slate-800"
                >
                  Close
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {PRESET_PHOTO_OPTIONS.map((preset, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => {
                      setSelectedPhoto(preset.url);
                      setShowPhotoPicker(false);
                    }}
                    className="relative h-20 rounded-xl overflow-hidden border hover:border-rose-500 group"
                  >
                    <img
                      src={preset.url}
                      alt={preset.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-black/60 text-[10px] text-white truncate px-1 py-0.5">
                      {preset.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick Add Pills: Photo, Milestone, Feelings, Partner, Location */}
          <div className="space-y-3 pt-1">
            {/* Feelings Selector */}
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5">
                <Smile className="w-3.5 h-3.5 text-rose-500" />
                How are you feeling?
              </label>
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                {FEELINGS_LIST.map((feeling) => (
                  <button
                    type="button"
                    key={feeling}
                    onClick={() => setSelectedFeeling(selectedFeeling === feeling ? '' : feeling)}
                    className={`text-xs px-2.5 py-1 rounded-full whitespace-nowrap transition-all ${
                      selectedFeeling === feeling
                        ? 'bg-rose-500 text-white font-medium shadow-xs'
                        : 'bg-slate-100 hover:bg-rose-100 text-slate-700'
                    }`}
                  >
                    {feeling}
                  </button>
                ))}
              </div>
            </div>

            {/* Milestone Selector */}
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Celebrate Relationship Milestone (Optional):
              </label>
              <select
                value={selectedMilestone}
                onChange={(e) => setSelectedMilestone(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-400 outline-hidden text-slate-800"
              >
                <option value="">No milestone / Just casual sharing</option>
                {MILESTONES_LIST.map((m) => (
                  <option key={m} value={m}>
                    ✨ {m}
                  </option>
                ))}
              </select>
            </div>

            {/* Partner Tagging & Location Inputs in 2 columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1">
                  <Heart className="w-3.5 h-3.5 text-rose-500" />
                  Tag Partner (Optional)
                </label>
                <input
                  type="text"
                  value={partnerName}
                  onChange={(e) => setPartnerName(e.target.value)}
                  placeholder="e.g. Leo Vance or @username"
                  className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-400 outline-hidden text-slate-800"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1">
                  <MapPin className="w-3.5 h-3.5 text-rose-500" />
                  Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Venice, Italy"
                  className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-400 outline-hidden text-slate-800"
                />
              </div>
            </div>

            {/* Media Upload Buttons */}
            <div className="flex items-center gap-2 pt-1">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*"
                className="hidden"
              />
              <button
                id="post-file-upload-btn"
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
              >
                <Upload className="w-3.5 h-3.5 text-rose-500" />
                Upload Local Photo
              </button>

              <button
                id="post-preset-photos-btn"
                type="button"
                onClick={() => setShowPhotoPicker(!showPhotoPicker)}
                className="flex-1 py-2 px-3 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors border border-rose-200"
              >
                <ImageIcon className="w-3.5 h-3.5 text-rose-500" />
                Choose Romantic Preset
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              id="submit-post-btn"
              type="submit"
              disabled={!content.trim()}
              className="w-full py-3 bg-gradient-to-r from-rose-500 via-rose-600 to-pink-600 hover:from-rose-600 hover:to-pink-700 disabled:opacity-50 text-white font-semibold rounded-2xl shadow-lg shadow-rose-500/25 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            >
              <Heart className="w-4 h-4 fill-white" />
              Publish to RealLovers Feed
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
