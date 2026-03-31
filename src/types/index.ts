/**
 * Central type definitions for the Lumina Chronicles application
 */

// View types
export type View = 'landing' | 'drafts' | 'scribe' | 'explore' | 'reader' | 'profile';

// Book/Chronicle types
export interface Book {
  id: string;
  title: string;
  subtitle?: string;
  color?: string;
  author?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Chronicle extends Book {
  content: string;
  chapters: Chapter[];
  coverImage?: string;
  status: 'draft' | 'published' | 'archived';
}

export interface Chapter {
  id: string;
  title: string;
  number: string;
  pages: Page[];
}

export interface Page {
  pageNumber: number;
  chapter: string;
  title: string;
  leftContent: string;
  leftContentExtra?: string;
  rightContent: string;
  rightContentExtra?: string;
}

// User types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  level: number;
  chroniclesBound: number;
  achievements: Achievement[];
  preferences: UserPreferences;
  createdAt: Date;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
}

export interface UserPreferences {
  theme: 'light' | 'dark';
  notifications: boolean;
  inkStyle: 'midnight' | 'sepia' | 'gold';
  parchmentStyle: 'vellum' | 'kraft' | 'aged';
}

// API types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  message?: string;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, any>;
}

// File upload types
export interface FileUploadRequest {
  file: File;
  format: 'pdf' | 'markdown' | 'txt';
}

export interface TransformationProgress {
  status: 'idle' | 'processing' | 'extracting' | 'generating' | 'creating' | 'complete' | 'error';
  progress: number;
  message: string;
}

// Gemini AI types
export interface GeminiTransformRequest {
  content: string;
  style: 'literary' | 'poetic' | 'narrative';
  length: 'short' | 'medium' | 'long';
}

export interface GeminiTransformResponse {
  transformedContent: string;
  scenes: Scene[];
  visualSuggestions: string[];
}

export interface Scene {
  title: string;
  description: string;
  tone: string;
}
