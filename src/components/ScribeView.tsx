import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Wand2, Loader2, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { Page, TransformationProgress } from '../types';
import { geminiService } from '../services/gemini';

interface ScribeViewProps {
  onComplete: (pages: Page[]) => void;
}

export const ScribeView: React.FC<ScribeViewProps> = ({ onComplete }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressMessage, setProgressMessage] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    const allowed = ['application/pdf', 'text/markdown', 'text/plain', 'application/x-markdown'];
    const isMarkdown = file.name.endsWith('.md') || file.name.endsWith('.markdown');
    if (!allowed.includes(file.type) && !isMarkdown) {
      setError('Only PDF, Markdown (.md), and TXT files are supported.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('File must be under 10MB.');
      return;
    }
    setError(null);
    setSelectedFile(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  }, []);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleTransform = async () => {
    if (!selectedFile || isProcessing) return;
    setIsProcessing(true);
    setError(null);
    setProgress(0);

    try {
      const pages = await geminiService.transformFileToPages(
        selectedFile,
        (p: TransformationProgress) => {
          setProgress(p.progress);
          setProgressMessage(p.message);
        }
      );
      setTimeout(() => onComplete(pages), 800);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setIsProcessing(false);
      setProgress(0);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 lg:p-12 overflow-hidden">
      {/* Ambient Background Blooms */}
      <div className="absolute top-[-10%] right-[-5%] w-[40rem] h-[40rem] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[5%] w-[30rem] h-[30rem] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Floating Alchemical Symbols */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none opacity-15 font-display">
        <div className="absolute top-20 left-40 text-4xl">🜂</div>
        <div className="absolute top-1/2 left-20 text-5xl">🜁</div>
        <div className="absolute bottom-20 left-60 text-3xl">🜃</div>
        <div className="absolute top-40 right-20 text-6xl">🜄</div>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.md,.markdown,.txt,application/pdf,text/markdown,text/plain"
        className="hidden"
        onChange={handleInputChange}
      />

      <div className="max-w-4xl w-full relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-on-surface text-4xl md:text-6xl mb-4 tracking-widest drop-shadow-md">
            Manifest Your Myth
          </h2>
          <p className="text-tertiary font-body text-lg italic opacity-80 max-w-lg mx-auto">
            Offer your ink to the living world. Let the scribe's breath transform silence into legend.
          </p>
        </motion.div>

        {/* The Parchment Drop Zone */}
        <motion.div
          className={cn(
            "w-full aspect-[4/3] max-h-[600px] bg-surface-container-low parchment-glow rounded-xl p-8 relative flex flex-col items-center justify-center border-2 border-dashed border-outline-variant/30 group cursor-pointer transition-colors duration-500",
            !isProcessing && "hover:border-primary/40",
            isDragging && "border-primary/60 bg-primary/5",
            isProcessing && "pointer-events-none"
          )}
          onClick={() => !isProcessing && fileInputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          {/* Corner Accents */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-primary/20" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary/20" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-primary/20" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-primary/20" />

          <AnimatePresence mode="wait">
            {!isProcessing ? (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center relative"
              >
                <div className="mb-6 relative inline-block">
                  <BookOpen className={cn(
                    "w-24 h-24 transition-all duration-700 transform",
                    selectedFile
                      ? "text-primary/70"
                      : "text-primary/30 group-hover:text-primary/60 group-hover:scale-110"
                  )} />
                  <div className="absolute inset-0 bg-primary-container/20 rounded-full blur-2xl group-hover:bg-primary-container/40 transition-all duration-700" />
                </div>

                {selectedFile ? (
                  <>
                    <h3 className="font-headline text-2xl text-primary mb-2 truncate max-w-xs mx-auto">
                      {selectedFile.name}
                    </h3>
                    <p className="text-on-surface-variant font-body text-sm">
                      {(selectedFile.size / 1024).toFixed(0)} KB &mdash; Click to change file
                    </p>
                  </>
                ) : (
                  <>
                    <h3 className="font-headline text-2xl text-on-surface mb-2">Drop your manuscript here</h3>
                    <p className="text-on-surface-variant font-body text-sm uppercase tracking-widest">
                      Supports PDF, Markdown, and TXT Grimoires
                    </p>
                  </>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="processing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full max-w-md text-center"
              >
                <div className="mb-8 flex justify-center">
                  <Loader2 className="w-16 h-16 text-primary animate-spin" />
                </div>
                <div className="flex justify-between items-end mb-2">
                  <span className="font-body text-xs uppercase tracking-wider text-primary">Infusing Ink...</span>
                  <span className="font-headline italic text-sm text-on-surface">{progress}%</span>
                </div>
                <div className="h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.4 }}
                    className="h-full ink-progress rounded-full relative"
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-secondary-container rounded-full shadow-[0_0_8px_#fcb4b3]" />
                  </motion.div>
                </div>

                <div className="mt-8 space-y-2">
                  <p className={cn("text-sm transition-opacity duration-500", progress >= 20 ? "opacity-100" : "opacity-30")}>
                    Reading your manuscript...
                  </p>
                  <p className={cn("text-sm transition-opacity duration-500", progress >= 50 ? "opacity-100" : "opacity-30")}>
                    Understanding your story...
                  </p>
                  <p className={cn("text-sm transition-opacity duration-500", progress >= 80 ? "opacity-100" : "opacity-30")}>
                    Binding your grimoire...
                  </p>
                </div>

                {progressMessage && (
                  <p className="mt-4 text-xs italic text-on-surface-variant">{progressMessage}</p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Error display */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="mt-4 flex items-center gap-2 text-sm text-secondary bg-secondary-container/30 px-4 py-3 rounded-lg w-full max-w-md"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div className="mt-10">
          <button
            onClick={handleTransform}
            disabled={isProcessing || !selectedFile}
            className="bg-gradient-to-r from-primary to-secondary text-on-primary font-headline text-lg px-12 py-4 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 flex items-center space-x-3 disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed"
          >
            <Wand2 className="w-6 h-6" />
            <span className="tracking-wide">Transform into Story</span>
          </button>
        </motion.div>

        <div className="mt-16 text-center max-w-sm">
          <p className="font-body italic text-tertiary text-sm">
            "The ink remembers what the hand forgets. Ensure your chronicle is complete before the transformation begins."
          </p>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-outline-variant/30 to-transparent mx-auto mt-4" />
        </div>
      </div>
    </div>
  );
};
