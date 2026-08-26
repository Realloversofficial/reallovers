import React from 'react';
import { 
  Heart, 
  MessageCircle, 
  UserPlus, 
  Sparkles, 
  CheckCheck, 
  Bell
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Notification } from '../types';

interface NotificationsViewProps {
  onUserClick: (userId: string) => void;
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({ onUserClick }) => {
  const { 
    notifications, 
    currentUser, 
    markNotificationsAsRead, 
    unreadNotificationsCount 
  } = useApp();

  const userNotifications = notifications.filter(
    (n) => n.recipientId === currentUser?.id
  );

  const getNotifIcon = (type: Notification['type']) => {
    switch (type) {
      case 'like':
        return <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />;
      case 'comment':
        return <MessageCircle className="w-3.5 h-3.5 text-sky-500" />;
      case 'follow':
        return <UserPlus className="w-3.5 h-3.5 text-purple-500" />;
      case 'milestone':
        return <Sparkles className="w-3.5 h-3.5 text-amber-500" />;
      default:
        return <Heart className="w-3.5 h-3.5 text-rose-500" />;
    }
  };

  return (
    <div className="w-full pb-20 max-w-xl mx-auto">
      {/* Header */}
      <div className="bg-white px-4 py-3 border-b border-rose-100/70 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">🔔</span>
          <h2 className="text-lg font-bold text-slate-800">Love Notifications</h2>
          {unreadNotificationsCount > 0 && (
            <span className="text-xs bg-rose-500 text-white font-bold px-2 py-0.5 rounded-full">
              {unreadNotificationsCount} new
            </span>
          )}
        </div>

        {unreadNotificationsCount > 0 && (
          <button
            id="mark-all-read-btn"
            onClick={markNotificationsAsRead}
            className="text-xs text-rose-600 hover:text-rose-700 font-semibold flex items-center gap-1 hover:underline"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            Mark all read
          </button>
        )}
      </div>

      {/* Notifications List */}
      <div className="p-3 space-y-2.5">
        {userNotifications.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center border border-rose-100 shadow-xs my-6 space-y-3">
            <div className="w-14 h-14 rounded-full bg-rose-50 flex items-center justify-center mx-auto text-rose-400">
              <Bell className="w-7 h-7" />
            </div>
            <h3 className="font-bold text-slate-800 text-base">No notifications yet</h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              When friends like your romantic posts, comment, or celebrate milestones, you will see alerts here.
            </p>
          </div>
        ) : (
          userNotifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => onUserClick(notif.actorId)}
              className={`w-full p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                notif.read
                  ? 'bg-white border-rose-100/70 hover:bg-rose-50/30'
                  : 'bg-rose-50/70 border-rose-200 shadow-xs'
              }`}
            >
              <div className="relative shrink-0">
                <img
                  src={notif.actorAvatar}
                  alt={notif.actorName}
                  className="w-12 h-12 rounded-full object-cover border-2 border-rose-200"
                />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white shadow-xs border border-rose-100 flex items-center justify-center">
                  {getNotifIcon(notif.type)}
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-xs text-slate-800 leading-snug">
                  <span className="font-bold text-slate-900 mr-1 hover:text-rose-600">
                    {notif.actorName}
                  </span>
                  <span className="text-slate-600">{notif.message}</span>
                </p>
                <span className="text-[10px] text-slate-400 mt-1 block">
                  {notif.createdAt}
                </span>
              </div>

              {!notif.read && (
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0 ring-4 ring-rose-200/50" />
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
