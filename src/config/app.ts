/**
 * Application configuration
 */

export const appConfig = {
  name: 'Lumina Chronicles',
  tagline: 'The Living Grimoire',
  version: '1.0.0',
  description:
    'An immersive platform for transforming memories into illuminated manuscripts using magical realism and AI-powered storytelling.',
  env: import.meta.env.VITE_APP_ENV || 'development',
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
} as const;

export const geminiConfig = {
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
  timeout: parseInt(import.meta.env.VITE_API_TIMEOUT || '30000', 10),
} as const;

export const fileConfig = {
  maxSize: parseInt(import.meta.env.VITE_MAX_FILE_SIZE || '10485760', 10), // 10MB default
  supportedFormats: ['pdf', 'markdown', 'txt'] as const,
} as const;
