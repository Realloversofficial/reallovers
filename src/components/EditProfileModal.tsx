import React, { useState, useRef } from 'react';
import { X, Upload, Heart, MapPin, Calendar, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RelationshipStatus, User } from '../types';
import { PRESET_PHOTO_OPTIONS } from '../data/seedData';

interface EditProfileModalProps {
  onClose: () => void;
}

const STATUS_OPTIONS: RelationshipStatus[] = [
  'Single',
  'Searching for Love',
  'In a Relationship',
  'Engaged',
  'Married',
  "It's Complicated"
];

export const EditProfileModal: React.FC<EditProfileModalProps> = ({ onClose }) => {
  const { currentUser, updateProfile } = useApp();

  const [name, setName] = useState(currentUser?.name || '');
  const [username, setUsername] = useState(currentUser?.username || '');
  const [bio, setBio] = useState(currentUser?.bio || '');
  const [relationshipStatus, setRelationshipStatus] = useState<RelationshipStatus>(
    currentUser?.relationshipStatus || 'Single'
  );
  const [partnerName, setPartnerName] = useState(currentUser?.partnerName || '');
  const [anniversaryDate, setAnniversaryDate] = useState(currentUser?.anniversaryDate || '');
  const [location, setLocation] = useState(currentUser?.location || '');
  const [avatar, setAvatar] = useState(currentUser?.avatar || '');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setAvatar(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: name.trim(),
      username: username.trim().toLowerCase().replace(/[^a-z0-9_]/g, ''),
      bio: bio.trim(),
      relationshipStatus,
      partnerName: partnerName.trim() || undefined,
      anniversaryDate: anniversaryDate || undefined,
      location: location.trim(),
      avatar
    });
    onClose();
  };

  return (
    <div
      id="edit-profile-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 overflow-y-auto"
    >
      <div className="relative w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl border border-rose-100 flex flex-col my-auto max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-rose-100 bg-rose-50/50">
          <div className="flex items-center gap-2">
            <span className="text-xl">💍</span>
            <h2 className="font-bold text-slate-800 text-lg">Edit Love Profile</h2>
          </div>
          <button
            id="close-edit-profile"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-200/70 hover:bg-slate-300 flex items-center justify-center text-slate-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSave} className="p-5 overflow-y-auto space-y-4">
          {/* Avatar Edit */}
          <div className="flex items-center gap-4">
            <img
              src={avatar}
              alt="Avatar Preview"
              className="w-16 h-16 rounded-full object-cover border-2 border-rose-400 shadow-sm"
            />
            <div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleAvatarUpload}
                accept="image/*"
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="py-1.5 px-3 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold rounded-xl border border-rose-200 flex items-center gap-1.5 transition-colors"
              >
                <Upload className="w-3.5 h-3.5" />
                Change Photo
              </button>
              <span className="text-[10px] text-slate-400 block mt-1">
                Upload image from your device
              </span>
            </div>
          </div>

          {/* Name & Username */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-400 outline-hidden text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Username (@)
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-400 outline-hidden text-slate-800"
              />
            </div>
          </div>

          {/* Relationship Status Selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Relationship Status
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {STATUS_OPTIONS.map((status) => (
                <button
                  type="button"
                  key={status}
                  onClick={() => setRelationshipStatus(status)}
                  className={`px-2.5 py-2 rounded-xl text-xs font-semibold text-left border transition-all ${
                    relationshipStatus === status
                      ? 'border-rose-500 bg-rose-50 text-rose-700 ring-2 ring-rose-200'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Partner & Anniversary if partnered */}
          {(relationshipStatus === 'In a Relationship' ||
            relationshipStatus === 'Engaged' ||
            relationshipStatus === 'Married') && (
            <div className="p-3 bg-rose-50/50 rounded-2xl border border-rose-200/70 space-y-3">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-rose-900 mb-1">
                  <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                  Partner Name / Tag
                </label>
                <input
                  type="text"
                  value={partnerName}
                  onChange={(e) => setPartnerName(e.target.value)}
                  placeholder="e.g. Liam Carter or @username"
                  className="w-full px-3 py-2 text-xs bg-white border border-rose-200 rounded-xl focus:ring-2 focus:ring-rose-400 outline-hidden text-slate-800"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-rose-900 mb-1">
                  <Calendar className="w-3.5 h-3.5 text-rose-500" />
                  Anniversary Date
                </label>
                <input
                  type="date"
                  value={anniversaryDate}
                  onChange={(e) => setAnniversaryDate(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-rose-200 rounded-xl focus:ring-2 focus:ring-rose-400 outline-hidden text-slate-800"
                />
              </div>
            </div>
          )}

          {/* Bio */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Romantic Bio
            </label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell your romantic story or what you look for in love..."
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-400 outline-hidden text-slate-800 resize-none"
            />
          </div>

          {/* Location */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1">
              <MapPin className="w-3.5 h-3.5 text-rose-500" />
              Location / City
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. San Francisco, CA"
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-400 outline-hidden text-slate-800"
            />
          </div>

          {/* Submit */}
          <button
            id="save-profile-btn"
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-semibold rounded-2xl shadow-lg shadow-rose-500/25 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            <Check className="w-4 h-4" />
            Save Profile Changes
          </button>
        </form>
      </div>
    </div>
  );
};
