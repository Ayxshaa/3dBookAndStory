import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Volume2, Edit3, BookOpen } from 'lucide-react';
import { cn } from '../lib/utils';
import { Page } from '../types';
import { SAMPLE_PAGES } from '../constants';

interface ReaderViewProps {
  onBack: () => void;
  pages?: Page[];
}

const PageContent = ({ page, isLeft }: { page: Page; isLeft: boolean }) => (
  <div className="relative z-10 space-y-6 opacity-90 h-full flex flex-col">
    {isLeft ? (
      <>
        <header className="mb-8">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-secondary mb-2">Chapter {page.chapter}</p>
          <h2 className="font-headline text-3xl md:text-4xl text-primary font-bold leading-tight drop-shadow-sm">{page.title}</h2>
        </header>

        <div className="space-y-4 text-base md:text-lg leading-relaxed text-on-surface/80 text-justify">
          <p className="first-letter:text-6xl first-letter:font-headline first-letter:float-left first-letter:mr-3 first-letter:text-primary first-letter:leading-none">
            {page.leftContent}
          </p>
          {page.leftContentExtra && <p>{page.leftContentExtra}</p>}
        </div>
      </>
    ) : (
      <>
        <div className="space-y-4 text-base md:text-lg leading-relaxed text-on-surface/80 text-justify pt-8">
          <p>{page.rightContent}</p>
          {page.rightContentExtra && <p>{page.rightContentExtra}</p>}
        </div>

        <div className="mt-auto flex justify-center opacity-10 pb-8">
          <div className="w-24 h-24">
            <img
              src={`https://picsum.photos/seed/sigil-${page.pageNumber}/200/200`}
              alt="Sigil"
              className="w-full h-full object-contain grayscale"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
        <div className="absolute bottom-0 right-0 font-headline italic text-on-surface-variant/40 text-sm">
          {page.pageNumber}
        </div>
      </>
    )}
  </div>
);

const ControlButton = ({ icon: Icon, label }: { icon: any; label: string }) => (
  <button className="flex flex-col items-center gap-2 group">
    <div className="w-12 h-12 rounded-full bg-surface-container-highest/80 backdrop-blur-md flex items-center justify-center text-primary shadow-sm hover:shadow-lg transition-all group-active:scale-90">
      <Icon className="w-5 h-5" />
    </div>
    <span className="font-body text-[10px] uppercase tracking-widest text-on-surface/60">{label}</span>
  </button>
);

export const ReaderView: React.FC<ReaderViewProps> = ({ onBack, pages }) => {
  const PAGES: Page[] = pages && pages.length > 0 ? pages : (SAMPLE_PAGES as Page[]);

  const [currentPage, setCurrentPage] = useState(0);
  const [isTurning, setIsTurning] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

  const handleNext = () => {
    if (currentPage < PAGES.length - 1 && !isTurning) {
      setDirection('next');
      setIsTurning(true);
      setTimeout(() => {
        setCurrentPage(prev => prev + 1);
        setIsTurning(false);
      }, 800);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0 && !isTurning) {
      setDirection('prev');
      setIsTurning(true);
      setTimeout(() => {
        setCurrentPage(prev => prev - 1);
        setIsTurning(false);
      }, 800);
    }
  };

  const page = PAGES[currentPage];
  const nextPage = PAGES[currentPage + 1];
  const prevPage = PAGES[currentPage - 1];

  return (
    <div className="relative min-h-screen pt-20 flex items-center justify-center overflow-hidden bg-surface">
      {/* Environment Background (The Desk) */}
      <div className="absolute inset-0 z-0 wood-grain opacity-40" />

      {/* Atmospheric Lighting */}
      <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-primary-container/20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-fixed/10 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      {/* The Book Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-5xl px-8 perspective-1000"
      >
        {/* Shadow for the whole book */}
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[90%] h-12 bg-black/30 blur-3xl rounded-[100%]" />

        {/* Realistic Open Book Model */}
        <div className="relative flex flex-col md:flex-row items-stretch min-h-[650px] shadow-2xl bg-surface-container-low rounded-lg overflow-visible" style={{ transformStyle: 'preserve-3d' }}>

          {/* Static Left Page (Underneath) */}
          <div className="flex-1 p-8 md:p-16 relative overflow-hidden border-r border-outline-variant/20 rounded-l-lg bg-surface-container-low">
            <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-black/5 to-transparent" />
            <PageContent page={direction === 'next' ? page : (prevPage || page)} isLeft />

            <button
              onClick={currentPage === 0 ? onBack : handlePrev}
              className="absolute bottom-6 left-6 opacity-30 flex items-center gap-2 hover:opacity-100 transition-opacity z-30"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="font-body text-[10px] uppercase tracking-widest">
                {currentPage === 0 ? 'Back to Library' : 'Previous Page'}
              </span>
            </button>
          </div>

          {/* Spine / Center Fold */}
          <div className="w-4 bg-[#2d1b10] relative z-40 flex flex-col items-center py-8 shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]">
            <div className="w-px h-full bg-white/10" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-32 bg-secondary shadow-lg rounded-b-sm flex flex-col items-center justify-end pb-4 border-x border-secondary-container/20">
              <div className="w-1 h-1 rounded-full bg-primary-container/50" />
            </div>
          </div>

          {/* Static Right Page (Underneath) */}
          <div className="flex-1 p-8 md:p-16 relative overflow-hidden border-l border-outline-variant/20 rounded-r-lg bg-surface-container-low">
            <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-black/5 to-transparent" />
            <PageContent page={direction === 'next' ? (nextPage || page) : page} isLeft={false} />

            <button
              onClick={handleNext}
              disabled={currentPage === PAGES.length - 1}
              className={cn(
                "absolute bottom-6 right-6 opacity-60 flex items-center gap-2 group cursor-pointer z-30",
                currentPage === PAGES.length - 1 && "opacity-0 pointer-events-none"
              )}
            >
              <span className="font-body text-[10px] uppercase tracking-widest text-primary">Turn Page</span>
              <ChevronRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Turning Page (The Animation) */}
          <AnimatePresence initial={false}>
            {isTurning && (
              <motion.div
                key={currentPage + direction}
                initial={{ rotateY: direction === 'next' ? 0 : -180 }}
                animate={{ rotateY: direction === 'next' ? -180 : 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: direction === 'next' ? '50%' : 0,
                  width: '50%',
                  height: '100%',
                  transformOrigin: direction === 'next' ? 'left center' : 'right center',
                  transformStyle: 'preserve-3d',
                  zIndex: 50,
                }}
              >
                {/* Front of the turning page */}
                <div
                  className="absolute inset-0 bg-surface-container-low p-8 md:p-16 border-l border-outline-variant/20 overflow-hidden shadow-[-20px_0_50px_rgba(0,0,0,0.1)]"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-black/5 to-transparent" />
                  <PageContent page={direction === 'next' ? page : prevPage!} isLeft={direction !== 'next'} />
                </div>

                {/* Back of the turning page */}
                <div
                  className="absolute inset-0 bg-surface-container-low p-8 md:p-16 border-r border-outline-variant/20 overflow-hidden shadow-[20px_0_50px_rgba(0,0,0,0.1)]"
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                >
                  <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-black/5 to-transparent" />
                  <PageContent page={direction === 'next' ? nextPage! : page} isLeft={direction === 'next'} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Floating Interaction Controls */}
        <div className="flex justify-center mt-12 gap-8">
          <ControlButton icon={Volume2} label="Narration" />
          <ControlButton icon={Edit3} label="Annotate" />
          <ControlButton icon={BookOpen} label="Auto-Read" />
        </div>
      </motion.div>

      {/* Ambient Side UI */}
      <aside className="fixed right-8 top-32 w-64 hidden lg:block">
        <div className="bg-surface-container-high/40 backdrop-blur-xl p-6 rounded-lg border border-white/10 shadow-xl">
          <h3 className="font-headline text-lg text-primary mb-4 border-b border-outline-variant/30 pb-2">Reading Context</h3>
          <div className="space-y-4">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-secondary font-bold">Atmosphere</p>
              <p className="italic text-sm text-on-surface-variant">Quiet Afternoon in the Archivist's Study</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-secondary font-bold">Soundscape</p>
              <div className="flex items-center gap-2 mt-1">
                <Volume2 className="w-3 h-3 text-primary" />
                <span className="text-xs text-on-surface-variant">Crackling Fire & Distant Chimes</span>
              </div>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-secondary font-bold">Pages</p>
              <p className="text-sm text-on-surface-variant">{currentPage + 1} of {PAGES.length}</p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};
