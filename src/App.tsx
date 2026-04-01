import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ErrorBoundary } from './components/error/ErrorBoundary';
import { SideNav, BottomNav } from './components/Navigation';
import { ScribeView } from './components/ScribeView';
import { LibraryView } from './components/LibraryView';
import { ReaderView } from './components/ReaderView';
import { LandingView } from './components/LandingView';
import { ProfileView } from './components/ProfileView';
import { useViewNavigation } from './hooks/useViewNavigation';
import { Page } from './types';

export default function App() {
  const { activeView, navigateTo } = useViewNavigation('landing');
  const [bookPages, setBookPages] = useState<Page[]>([]);

  const handleScribeComplete = (pages: Page[]) => {
    setBookPages(pages);
    navigateTo('reader');
  };

  const renderView = () => {
    switch (activeView) {
      case 'landing':
        return (
          <LandingView
            onStart={() => navigateTo('scribe')}
            onExplore={() => navigateTo('explore')}
            onMyStories={() => navigateTo('drafts')}
            onProfile={() => navigateTo('profile')}
          />
        );
      case 'scribe':
        return <ScribeView onComplete={handleScribeComplete} />;
      case 'explore':
      case 'drafts':
        return <LibraryView onBookClick={() => navigateTo('reader')} />;
      case 'reader':
        return <ReaderView onBack={() => navigateTo('explore')} pages={bookPages} />;
      case 'profile':
        return <ProfileView />;
      default:
        return (
          <LandingView
            onStart={() => navigateTo('scribe')}
            onExplore={() => navigateTo('explore')}
            onMyStories={() => navigateTo('drafts')}
            onProfile={() => navigateTo('profile')}
          />
        );
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-surface selection:bg-secondary-container selection:text-secondary">
        {activeView !== 'landing' && (
          <>
            <SideNav activeView={activeView} onViewChange={navigateTo} />
            <BottomNav activeView={activeView} onViewChange={navigateTo} />
          </>
        )}

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Global Visual Artifacts */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[60] mix-blend-overlay opacity-10">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <filter id="noiseFilter">
              <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noiseFilter)" />
          </svg>
        </div>
      </div>
    </ErrorBoundary>
  );
}
