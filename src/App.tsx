import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { FeedView } from './components/FeedView';
import { ExploreSearchView } from './components/ExploreSearchView';
import { ChatView } from './components/ChatView';
import { NotificationsView } from './components/NotificationsView';
import { ProfileView } from './components/ProfileView';
import { CreatePostModal } from './components/CreatePostModal';
import { AuthModal } from './components/AuthModal';
import { SwitchAccountModal } from './components/SwitchAccountModal';

function MainApp() {
  const {
    activeTab,
    selectedUserId,
    setSelectedUserId,
    isCreatePostOpen,
    setIsCreatePostOpen,
    isAuthModalOpen,
    setIsAuthModalOpen,
    isSwitchAccountOpen,
    setIsSwitchAccountOpen
  } = useApp();

  const handleUserClick = (userId: string) => {
    setSelectedUserId(userId);
  };

  const handleBackFromProfile = () => {
    setSelectedUserId(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50/60 via-pink-50/30 to-rose-50/70 flex flex-col items-center justify-start antialiased text-slate-800">
      {/* Mobile / Desktop Outer Wrapper */}
      <div className="w-full max-w-xl md:shadow-2xl md:my-3 md:rounded-3xl border-0 md:border md:border-rose-100/80 bg-white min-h-screen md:min-h-[92vh] flex flex-col overflow-hidden relative">
        {/* Top App Navbar */}
        <Navbar onUserClick={handleUserClick} />

        {/* View Router */}
        <main className="flex-1 w-full overflow-y-auto">
          {selectedUserId ? (
            <ProfileView
              userId={selectedUserId}
              onUserClick={handleUserClick}
              onBack={handleBackFromProfile}
            />
          ) : (
            <>
              {activeTab === 'feed' && (
                <FeedView onUserClick={handleUserClick} />
              )}
              {activeTab === 'explore' && (
                <ExploreSearchView onUserClick={handleUserClick} />
              )}
              {activeTab === 'messages' && (
                <ChatView onUserClick={handleUserClick} />
              )}
              {activeTab === 'notifications' && (
                <NotificationsView onUserClick={handleUserClick} />
              )}
              {activeTab === 'profile' && (
                <ProfileView onUserClick={handleUserClick} />
              )}
            </>
          )}
        </main>

        {/* Mobile Bottom Navigation Bar */}
        <BottomNav />

        {/* Modals */}
        {isCreatePostOpen && (
          <CreatePostModal onClose={() => setIsCreatePostOpen(false)} />
        )}

        {isAuthModalOpen && (
          <AuthModal onClose={() => setIsAuthModalOpen(false)} />
        )}

        {isSwitchAccountOpen && (
          <SwitchAccountModal onClose={() => setIsSwitchAccountOpen(false)} />
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}
