import React, { useState } from 'react';
import { X, Heart, Sparkles, LogIn, UserPlus, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RelationshipStatus } from '../types';
import { RelationshipBadge } from './RelationshipBadge';

interface AuthModalProps {
  onClose: () => void;
}

const RELATIONSHIP_STATUS_OPTIONS: RelationshipStatus[] = [
  'Single',
  'Searching for Love',
  'In a Relationship',
  'Engaged',
  'Married',
  "It's Complicated"
];

export const AuthModal: React.FC<AuthModalProps> = ({ onClose }) => {
  const { users, switchUser, login, signup } = useApp();

  const [mode, setMode] = useState<'demo' | 'login' | 'signup'>('demo');
  const [loginInput, setLoginInput] = useState('');
  const [loginError, setLoginError] = useState('');

  // Signup form state
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [relationshipStatus, setRelationshipStatus] = useState<RelationshipStatus>('In a Relationship');
  const [partnerName, setPartnerName] = useState('');
  const [location, setLocation] = useState('San Francisco, CA');
  const [bio, setBio] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const success = login(loginInput.trim());
    if (!success) {
      setLoginError('No lover found with that username or email. Try Demo mode!');
    }
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !username.trim()) return;

    signup({
      name: name.trim(),
      username: username.trim().toLowerCase().replace(/[^a-z0-9_]/g, ''),
      email: email.trim() || `${username.trim()}@reallovers.app`,
      relationshipStatus,
      partnerName: partnerName.trim() || undefined,
      location: location.trim(),
      bio: bio.trim() || 'Living for love, shared memories & romantic dates ✨'
    });
  };

  return (
    <div
      id="auth-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4 overflow-y-auto"
    >
      <div className="relative w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl border border-rose-100 flex flex-col my-auto max-h-[92vh]">
        {/* Header */}
        <div className="p-5 text-center bg-gradient-to-b from-rose-500/10 to-transparent border-b border-rose-100">
          <div className="w-12 h-12 bg-gradient-to-tr from-rose-500 to-pink-500 rounded-2xl flex items-center justify-center text-white mx-auto shadow-md shadow-rose-500/25 mb-2">
            <Heart className="w-7 h-7 fill-white" />
          </div>
          <h2 className="text-xl font-bold text-slate-800">Welcome to RealLovers</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            The authentic social space for couples & romantic souls
          </p>

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-rose-100 bg-rose-50/40">
          <button
            onClick={() => setMode('demo')}
            className={`flex-1 py-2.5 text-xs font-bold transition-all border-b-2 ${
              mode === 'demo'
                ? 'text-rose-600 border-rose-600 bg-white'
                : 'text-slate-500 border-transparent hover:text-slate-800'
            }`}
          >
            ✨ Quick Demo
          </button>
          <button
            onClick={() => setMode('login')}
            className={`flex-1 py-2.5 text-xs font-bold transition-all border-b-2 ${
              mode === 'login'
                ? 'text-rose-600 border-rose-600 bg-white'
                : 'text-slate-500 border-transparent hover:text-slate-800'
            }`}
          >
            Log In
          </button>
          <button
            onClick={() => setMode('signup')}
            className={`flex-1 py-2.5 text-xs font-bold transition-all border-b-2 ${
              mode === 'signup'
                ? 'text-rose-600 border-rose-600 bg-white'
                : 'text-slate-500 border-transparent hover:text-slate-800'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Body based on mode */}
        <div className="p-5 overflow-y-auto">
          {mode === 'demo' && (
            <div className="space-y-3">
              <div className="bg-rose-50 p-3 rounded-2xl border border-rose-200 text-xs text-rose-800">
                <span className="font-bold block mb-0.5">🌟 1-Click Demo Mode (Free)</span>
                Select any pre-configured lover profile to experience the app immediately without password!
              </div>

              <div className="space-y-2">
                {users.slice(0, 5).map((user) => (
                  <button
                    key={user.id}
                    onClick={() => {
                      switchUser(user.id);
                      onClose();
                    }}
                    className="w-full p-2.5 rounded-2xl border border-slate-200 hover:border-rose-400 hover:bg-rose-50/40 text-left flex items-center justify-between transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-10 h-10 rounded-full object-cover border border-rose-300"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-xs text-slate-800 group-hover:text-rose-600">
                            {user.name}
                          </span>
                          <RelationshipBadge status={user.relationshipStatus} size="sm" />
                        </div>
                        <span className="text-[11px] text-slate-500">@{user.username}</span>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-rose-600 group-hover:underline">
                      Enter →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Username or Email
                </label>
                <input
                  type="text"
                  value={loginInput}
                  onChange={(e) => setLoginInput(e.target.value)}
                  placeholder="e.g. maya_and_leo or sofia@reallovers.app"
                  required
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-400 outline-hidden text-slate-800"
                />
              </div>

              {loginError && (
                <p className="text-xs text-red-500 font-medium">{loginError}</p>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-rose-500 hover:bg-rose-600 text-white font-semibold rounded-2xl shadow-md shadow-rose-500/20 text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <LogIn className="w-4 h-4" />
                Sign In to RealLovers
              </button>
            </form>
          )}

          {mode === 'signup' && (
            <form onSubmit={handleSignupSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Liam & Chloe"
                    required
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-400 outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Username
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. lovebirds"
                    required
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-400 outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Relationship Status
                </label>
                <select
                  value={relationshipStatus}
                  onChange={(e) => setRelationshipStatus(e.target.value as RelationshipStatus)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-400 outline-hidden"
                >
                  {RELATIONSHIP_STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Partner Name (Optional)
                </label>
                <input
                  type="text"
                  value={partnerName}
                  onChange={(e) => setPartnerName(e.target.value)}
                  placeholder="e.g. Maya Johnson"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-400 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Bio / Romantic Quote
                </label>
                <textarea
                  rows={2}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="A small note about you..."
                  className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-400 outline-hidden resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 text-white font-semibold rounded-2xl shadow-md shadow-rose-500/20 text-xs flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                <UserPlus className="w-4 h-4" />
                Create Free Profile
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
