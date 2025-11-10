import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Resources } from './components/Resources';
import { AIChat } from './components/AIChat';
import { ParentDashboard } from './components/ParentDashboard';
import { Footer } from './components/Footer';

export type UserType = 'student' | 'parent' | 'counselor' | null;

function App() {
  const [userType, setUserType] = useState<UserType>(null);
  const [showChat, setShowChat] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header userType={userType} setUserType={setUserType} />
      
      {!userType ? (
        <>
          <Hero setUserType={setUserType} />
          <Features />
          <Resources />
        </>
      ) : userType === 'parent' ? (
        <ParentDashboard />
      ) : (
        <Resources />
      )}
      
      <Footer />
      
      {/* AI Chat Widget */}
      <AIChat isOpen={showChat} setIsOpen={setShowChat} />
      
      {/* Chat Toggle Button */}
      <button
        onClick={() => setShowChat(!showChat)}
        className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg transition-all duration-200 hover:scale-105 z-50"
        aria-label="Open AI Chat"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </button>
    </div>
  );
}

export default App;