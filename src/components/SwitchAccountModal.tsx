import React from 'react';
import { X, Check, RefreshCw, Sparkles, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RelationshipBadge } from './RelationshipBadge';

interface SwitchAccountModalProps {
  onClose: () => void;
}

export const SwitchAccountModal: React.FC<SwitchAccountModalProps> = ({ onClose }) => {
  const { users, currentUser, switchUser, resetToDemoData } = useApp();

  return (
    <div
      id="switch-account-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
    >
      <div className="relative w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl border border-rose-100 flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-rose-100 bg-rose-50/50">
          <div className="flex items-center gap-2">
            <span className="text-xl">🎭</span>
            <div>
              <h2 className="font-bold text-slate-800 text-base">Switch Demo Persona</h2>
              <p className="text-[11px] text-slate-500">Test interactions across different lovers</p>
            </div>
          </div>
          <button
            id="close-switch-account"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-200/70 hover:bg-slate-300 flex items-center justify-center text-slate-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* User list */}
        <div className="p-4 overflow-y-auto space-y-2.5">
          {users.map((user) => {
            const isCurrent = user.id === currentUser?.id;
            return (
              <button
                key={user.id}
                id={`switch-to-${user.id}`}
                onClick={() => {
                  switchUser(user.id);
                  onClose();
                }}
                className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${
                  isCurrent
                    ? 'border-rose-500 bg-rose-50/80 shadow-xs'
                    : 'border-slate-200 hover:border-rose-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-rose-300 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-slate-800 text-sm truncate">
                        {user.name}
                      </span>
                      <RelationshipBadge status={user.relationshipStatus} size="sm" />
                    </div>
                    <p className="text-xs text-slate-500 truncate">@{user.username}</p>
                    {user.partnerName && (
                      <p className="text-[10px] text-rose-600 font-medium truncate">
                        ❤️ with {user.partnerName}
                      </p>
                    )}
                  </div>
                </div>

                {isCurrent && (
                  <div className="w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0 ml-2">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Footer Reset Action */}
        <div className="p-4 border-t border-rose-100 bg-slate-50 flex items-center justify-between">
          <button
            onClick={() => {
              if (window.confirm('Reset all posts, stories and notifications to original demo data?')) {
                resetToDemoData();
                onClose();
              }
            }}
            className="text-xs font-semibold text-slate-500 hover:text-rose-600 flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset Demo Data
          </button>

          <span className="text-[11px] text-slate-400">100% Free & Browser Stored</span>
        </div>
      </div>
    </div>
  );
};
