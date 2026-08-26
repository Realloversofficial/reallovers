import React, { useState, useRef } from 'react';
import { X, Image as ImageIcon, Upload, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRESET_PHOTO_OPTIONS } from '../data/seedData';

interface CreateStoryModalProps {
  onClose: () => void;
}

export const CreateStoryModal: React.FC<CreateStoryModalProps> = ({ onClose }) => {
  const { addStory, currentUser } = useApp();
  const [selectedPhoto, setSelectedPhoto] = useState<string>(PRESET_PHOTO_OPTIONS[0].url);
  const [caption, setCaption] = useState('');
  const [customPhotoUrl, setCustomPhotoUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const resultStr = event.target.result as string;
          setSelectedPhoto(resultStr);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCustomUrlApply = () => {
    if (customPhotoUrl.trim()) {
      setSelectedPhoto(customPhotoUrl.trim());
      setCustomPhotoUrl('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPhoto) return;

    addStory({
      mediaUrl: selectedPhoto,
      caption: caption.trim() || undefined
    });
    onClose();
  };

  return (
    <div
      id="create-story-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
    >
      <div className="relative w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl border border-rose-100 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-rose-50/50">
          <div className="flex items-center gap-2">
            <span className="text-xl">✨</span>
            <h2 className="font-bold text-slate-800 text-lg">Add to Your Story</h2>
          </div>
          <button
            id="close-create-story"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-200/70 hover:bg-slate-300 flex items-center justify-center text-slate-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto">
          {/* Photo Preview */}
          <div className="relative w-full h-56 bg-slate-900 rounded-2xl overflow-hidden border border-rose-200 shadow-inner group">
            {selectedPhoto ? (
              <img
                src={selectedPhoto}
                alt="Story Preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                <ImageIcon className="w-10 h-10 mb-2 text-rose-300" />
                <p className="text-xs">Choose or upload a romantic photo</p>
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-3">
              {caption ? (
                <p className="text-white text-xs font-medium truncate">{caption}</p>
              ) : (
                <span className="text-white/60 text-xs italic">Caption preview...</span>
              )}
            </div>
          </div>

          {/* Upload Button & Presets */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Select Story Photo:
            </label>
            <div className="grid grid-cols-4 gap-2 mb-3">
              {PRESET_PHOTO_OPTIONS.slice(0, 4).map((preset, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setSelectedPhoto(preset.url)}
                  className={`relative h-16 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedPhoto === preset.url
                      ? 'border-rose-500 ring-2 ring-rose-200 scale-95'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={preset.url}
                    alt={preset.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*"
                className="hidden"
              />
              <button
                id="story-upload-btn"
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 py-2 px-3 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold rounded-xl border border-rose-200 flex items-center justify-center gap-1.5 transition-colors"
              >
                <Upload className="w-3.5 h-3.5" />
                Upload from Phone / PC
              </button>
            </div>
          </div>

          {/* Caption Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Story Caption (Optional)
            </label>
            <input
              id="story-caption-input"
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="e.g., Golden hour with my favorite person ❤️"
              maxLength={90}
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:bg-white outline-hidden text-slate-800 placeholder-slate-400"
            />
          </div>

          {/* Submit */}
          <button
            id="publish-story-btn"
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-rose-500 via-rose-600 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-semibold rounded-2xl shadow-lg shadow-rose-500/25 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            <Sparkles className="w-4 h-4" />
            Share to Story
          </button>
        </form>
      </div>
    </div>
  );
};
