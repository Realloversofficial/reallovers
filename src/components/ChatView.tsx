import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, 
  Send, 
  Heart, 
  Sparkles, 
  Smile, 
  Image as ImageIcon,
  CheckCheck,
  Search,
  MessageCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRESET_LOVE_STICKERS, PRESET_PHOTO_OPTIONS } from '../data/seedData';
import { RelationshipBadge } from './RelationshipBadge';

interface ChatViewProps {
  onUserClick: (userId: string) => void;
}

export const ChatView: React.FC<ChatViewProps> = ({ onUserClick }) => {
  const { 
    currentUser, 
    users, 
    messages, 
    sendMessage, 
    activeChatUserId, 
    setActiveChatUserId 
  } = useApp();

  const [inputMessage, setInputMessage] = useState('');
  const [showStickers, setShowStickers] = useState(false);
  const [searchContact, setSearchContact] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activePartner = users.find((u) => u.id === activeChatUserId);

  // Filter conversations for the current user
  const userConversations = users.filter((u) => u.id !== currentUser?.id);

  // Messages between currentUser and activePartner
  const conversationMessages = messages.filter(
    (m) =>
      (m.senderId === currentUser?.id && m.receiverId === activeChatUserId) ||
      (m.senderId === activeChatUserId && m.receiverId === currentUser?.id)
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversationMessages, activeChatUserId]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || !activeChatUserId) return;

    sendMessage(activeChatUserId, inputMessage.trim());
    setInputMessage('');
  };

  const handleSendSticker = (sticker: typeof PRESET_LOVE_STICKERS[0]) => {
    if (!activeChatUserId) return;
    sendMessage(
      activeChatUserId, 
      sticker.text, 
      sticker.type as 'heart' | 'rose' | 'card' | 'date_invite'
    );
    setShowStickers(false);
  };

  const handleSendPresetPhoto = (photoUrl: string) => {
    if (!activeChatUserId) return;
    sendMessage(
      activeChatUserId, 
      'Sharing a romantic memory with you 📸✨', 
      undefined, 
      photoUrl
    );
  };

  // If no contact is active, show conversation list
  if (!activeChatUserId || !activePartner) {
    const filteredContacts = userConversations.filter((user) => {
      const q = searchContact.toLowerCase();
      return (
        user.name.toLowerCase().includes(q) ||
        user.username.toLowerCase().includes(q)
      );
    });

    return (
      <div className="w-full pb-20 max-w-xl mx-auto">
        {/* Header */}
        <div className="bg-white px-4 py-3 border-b border-rose-100/70 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <span className="text-xl">💌</span>
              Private Love Messages
            </h2>
            <span className="text-xs bg-rose-50 text-rose-600 px-2.5 py-1 rounded-full font-semibold border border-rose-100">
              Encrypted & Local
            </span>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchContact}
              onChange={(e) => setSearchContact(e.target.value)}
              placeholder="Search conversations..."
              className="w-full pl-9 pr-4 py-2 bg-rose-50/50 text-xs sm:text-sm text-slate-800 rounded-xl border border-rose-200 outline-hidden focus:bg-white focus:ring-2 focus:ring-rose-400 placeholder-slate-400"
            />
          </div>
        </div>

        {/* Contact List */}
        <div className="p-3 space-y-2">
          {filteredContacts.map((contact) => {
            // Find last message with this contact
            const thread = messages
              .filter(
                (m) =>
                  (m.senderId === currentUser?.id && m.receiverId === contact.id) ||
                  (m.senderId === contact.id && m.receiverId === currentUser?.id)
              )
              .sort(
                (a, b) =>
                  new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
              );

            const lastMessage = thread[thread.length - 1];

            return (
              <div
                key={contact.id}
                id={`chat-contact-${contact.id}`}
                onClick={() => setActiveChatUserId(contact.id)}
                className="w-full bg-white p-3 rounded-2xl border border-rose-100 hover:border-rose-300 hover:bg-rose-50/40 shadow-2xs transition-all flex items-center gap-3.5 cursor-pointer"
              >
                <div className="relative">
                  <img
                    src={contact.avatar}
                    alt={contact.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-rose-200"
                  />
                  <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 truncate">
                      <span className="font-bold text-sm text-slate-800 truncate">
                        {contact.name}
                      </span>
                      <RelationshipBadge status={contact.relationshipStatus} size="sm" />
                    </div>
                    {lastMessage && (
                      <span className="text-[10px] text-slate-400 shrink-0 ml-2">
                        {lastMessage.createdAt}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-500 truncate mt-1">
                    {lastMessage ? (
                      lastMessage.loveNoteType ? (
                        <span className="text-rose-600 font-medium">
                          {lastMessage.loveNoteType === 'rose' && '🌹 Sent a rose'}
                          {lastMessage.loveNoteType === 'heart' && '❤️ Sent love'}
                          {lastMessage.loveNoteType === 'card' && '💌 Sent a love note'}
                          {lastMessage.loveNoteType === 'date_invite' && '🥂 Sent date invite'}
                        </span>
                      ) : (
                        lastMessage.text
                      )
                    ) : (
                      `Start a warm romantic conversation with ${contact.name.split(' ')[0]}...`
                    )}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Active Chat Screen
  return (
    <div className="w-full h-[calc(100vh-120px)] max-w-xl mx-auto flex flex-col bg-slate-50 relative pb-16">
      {/* Active Header */}
      <div className="bg-white px-4 py-2.5 border-b border-rose-100 flex items-center justify-between shadow-xs shrink-0">
        <div className="flex items-center gap-2.5">
          <button
            id="back-to-contacts-btn"
            onClick={() => setActiveChatUserId(null)}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-600"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div
            onClick={() => onUserClick(activePartner.id)}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <img
              src={activePartner.avatar}
              alt={activePartner.name}
              className="w-10 h-10 rounded-full object-cover border-2 border-rose-300 group-hover:scale-105 transition-transform"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-sm text-slate-800 group-hover:text-rose-600">
                  {activePartner.name}
                </span>
                <RelationshipBadge status={activePartner.relationshipStatus} size="sm" />
              </div>
              <span className="text-[10px] text-emerald-600 font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Active on RealLovers
              </span>
            </div>
          </div>
        </div>

        {/* Quick Send Heart Button */}
        <button
          onClick={() => sendMessage(activePartner.id, 'Sending you lots of love ❤️✨', 'heart')}
          className="p-2 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 transition-transform active:scale-90"
          title="Send Quick Heart"
        >
          <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {conversationMessages.length === 0 ? (
          <div className="text-center py-10 space-y-2">
            <span className="text-4xl">💌</span>
            <p className="text-sm font-semibold text-slate-700">
              No messages with {activePartner.name} yet
            </p>
            <p className="text-xs text-slate-400">
              Say hello or send a sweet romantic sticker below!
            </p>
          </div>
        ) : (
          conversationMessages.map((msg) => {
            const isMine = msg.senderId === currentUser?.id;

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[78%] rounded-2xl px-4 py-2.5 shadow-2xs ${
                    isMine
                      ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-br-xs'
                      : 'bg-white text-slate-800 border border-rose-100 rounded-bl-xs'
                  }`}
                >
                  {/* Media attached */}
                  {msg.mediaUrl && (
                    <img
                      src={msg.mediaUrl}
                      alt="Attachment"
                      className="w-full h-40 object-cover rounded-xl mb-2 border border-white/20"
                    />
                  )}

                  {/* Special love note card styling */}
                  {msg.loveNoteType ? (
                    <div className="flex items-center gap-2 font-medium text-xs sm:text-sm">
                      <span className="text-2xl">
                        {msg.loveNoteType === 'rose' && '🌹'}
                        {msg.loveNoteType === 'heart' && '💖'}
                        {msg.loveNoteType === 'card' && '💌'}
                        {msg.loveNoteType === 'date_invite' && '🥂'}
                      </span>
                      <span>{msg.text}</span>
                    </div>
                  ) : (
                    <p className="text-xs sm:text-sm leading-relaxed">{msg.text}</p>
                  )}
                </div>

                <div className="flex items-center gap-1 mt-1 text-[10px] text-slate-400 px-1">
                  <span>{msg.createdAt}</span>
                  {isMine && <CheckCheck className="w-3 h-3 text-rose-500" />}
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Romantic Stickers Drawer */}
      {showStickers && (
        <div className="bg-white border-t border-rose-100 p-3 shrink-0 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-700">Quick Love Gestures</span>
            <button
              onClick={() => setShowStickers(false)}
              className="text-xs text-slate-400 hover:text-slate-600"
            >
              Close
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {PRESET_LOVE_STICKERS.map((sticker) => (
              <button
                key={sticker.type}
                onClick={() => handleSendSticker(sticker)}
                className="p-2.5 bg-rose-50 hover:bg-rose-100 rounded-xl text-left border border-rose-200/80 flex items-center gap-2.5 transition-colors"
              >
                <span className="text-2xl">{sticker.icon}</span>
                <div>
                  <span className="block text-xs font-bold text-rose-900">
                    {sticker.label}
                  </span>
                  <span className="block text-[10px] text-rose-700 truncate max-w-[130px]">
                    {sticker.text}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Bar */}
      <div className="bg-white p-3 border-t border-rose-100/90 shrink-0">
        <form onSubmit={handleSend} className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowStickers(!showStickers)}
            className={`p-2 rounded-xl border transition-colors ${
              showStickers
                ? 'bg-rose-500 text-white border-rose-500'
                : 'bg-rose-50 text-rose-600 hover:bg-rose-100 border-rose-200'
            }`}
            title="Love Gestures"
          >
            <Sparkles className="w-4 h-4" />
          </button>

          <input
            id="chat-message-input"
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder={`Message ${activePartner.name.split(' ')[0]}...`}
            className="flex-1 px-4 py-2.5 bg-slate-50 text-xs sm:text-sm text-slate-800 rounded-full border border-slate-200 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-rose-400 placeholder-slate-400"
          />

          <button
            id="chat-send-btn"
            type="submit"
            disabled={!inputMessage.trim()}
            className="w-10 h-10 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 disabled:opacity-40 text-white flex items-center justify-center transition-all shadow-md shadow-rose-500/20 active:scale-95"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
