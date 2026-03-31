# Lumina Chronicles - The Living Grimoire

An immersive, cinematic platform for transforming memories into illuminated manuscripts using magical realism and editorial design. Powered by Google's Gemini AI for intelligent story transformation.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![React](https://img.shields.io/badge/React-19-blue.svg)
![Tailwind](https://img.shields.io/badge/Tailwind-4-blue.svg)

## 🌟 Features

- **AI-Powered Story Transformation**: Upload documents and let Gemini AI transform them into beautiful chronicles
- **Immersive Reading Experience**: 3D book page-turning interface with cinematic animations
- **Chronicle Management**: Create, organize, and manage your digital manuscripts
- **User Profiles**: Track achievements, manage preferences, and personalize your experience
- **Responsive Design**: Beautiful experience on desktop and mobile devices
- **Magical Aesthetics**: Enchanting UI with carefully crafted animations and visual effects

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ 
- npm or yarn
- Google Gemini API key

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd lumina-chronicles
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
# Edit .env.local and add your Gemini API key
```

4. **Run the development server**
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
lumina-chronicles/
├── src/
│   ├── components/          # React components
│   │   ├── views/          # Page-level components (Landing, Scribe, etc.)
│   │   ├── ui/             # Reusable UI components
│   │   └── error/          # Error handling components
│   ├── hooks/              # Custom React hooks
│   ├── services/           # API services (Gemini, etc.)
│   ├── types/              # TypeScript type definitions
│   ├── constants/          # Application constants and config
│   ├── lib/                # Utility functions
│   ├── App.tsx             # Root component
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles with Tailwind
├── index.html              # HTML entry point
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.ts      # Tailwind CSS configuration (if exists)
├── package.json            # Project dependencies
├── .env.example            # Environment variables template
└── .gitignore              # Git ignore rules
```

## 🎨 Design System

### Color Palette
- **Primary**: `#77592c` (warm brown)
- **Secondary**: `#864f4f` (dusty rose)
- **Tertiary**: `#76593b` (earthy brown)
- **Surface**: `#fff8f0` (cream)

### Typography
- **Display**: Cinzel (large headings)
- **Headline**: Noto Serif (section headers)
- **Body**: Newsreader (paragraph text)
- **Sans**: Inter (UI elements)

## 🔧 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Clean build artifacts
npm run clean

# Type checking
npm run lint
```

## 📚 Views/Pages

### Landing View
- Hero section with app introduction
- Feature highlights
- Call-to-action buttons
- Featured stories carousel

### Scribe View
- Manuscript upload interface
- File format support (PDF, Markdown, TXT)
- AI transformation progress tracking
- Real-time status updates

### Library View
- Browse all created chronicles
- Search functionality
- Category filtering
- Featured stories section

### Reader View
- 3D book interface with page turning
- Two-page spread view
- Chapter navigation
- Reading context sidebar
- Immersive background atmosphere

### Profile View
- User profile information
- Achievement tracking
- Settings management
- Account preferences

## 🤖 AI Integration

The application uses Google's Gemini API for intelligent story transformation:

```typescript
// Example usage
import { geminiService } from './services/gemini';

const response = await geminiService.transformManuscript({
  content: 'Your story content',
  style: 'literary',
  length: 'medium'
}, (progress) => {
  console.log(`${progress.progress}% - ${progress.message}`);
});
```

## 🔐 Environment Variables

Create a `.env.local` file with:

```
VITE_GEMINI_API_KEY=your_api_key_here
VITE_APP_ENV=development
VITE_API_TIMEOUT=30000
VITE_MAX_FILE_SIZE=10485760
```

## 🛠️ Technology Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS v4
- **Animations**: Motion One
- **Icons**: Lucide React
- **Language**: TypeScript
- **AI API**: Google Gemini
- **Type Safety**: Full TypeScript support

## 📖 Development

### Adding New Views

1. Create a new component in `src/components/views/`
2. Add the view type to `src/types/index.ts`
3. Update the view constants in `src/constants/index.ts`
4. Add routing logic in `App.tsx`

### Adding New Components

1. Create component in appropriate folder (`ui/`, `views/`, etc.)
2. Define TypeScript props interface
3. Use Tailwind classes for styling
4. Export from component barrel file if needed

### Error Handling

Wrap components with `ErrorBoundary` for error catching:

```tsx
import { ErrorBoundary } from './components/error/ErrorBoundary';

<ErrorBoundary>
  <YourComponent />
</ErrorBoundary>
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
vercel
```

The `vite.config.ts` is pre-configured for optimal production builds with:
- Code splitting
- Asset optimization
- Tree-shaking
- Minification

## 📝 Contributing

1. Follow the existing code structure
2. Use TypeScript for type safety
3. Keep components small and focused
4. Use proper error handling
5. Add comments for complex logic

## 🐛 Troubleshooting

### API Key Not Recognized
- Ensure `.env.local` is in the root directory
- Restart the dev server after updating `.env.local`
- Check that the key is valid in Gemini API console

### Styles Not Loading
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Ensure Tailwind CSS is properly configured in `vite.config.ts`

### Build Errors
- Check Node.js version: `node --version` (should be 20+)
- Clear dist folder: `npm run clean`
- Rebuild: `npm run build`

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes

## 🙏 Acknowledgments

- Google Gemini API for AI-powered story transformation
- Motion for smooth animations
- Tailwind CSS for utility-first styling
- Lucide React for beautiful icons
