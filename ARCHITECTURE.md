# Lumina Chronicles - Architecture Guide

## Overview

Lumina Chronicles is built with a modular, scalable architecture designed for:
- **Type Safety**: Full TypeScript support throughout
- **Separation of Concerns**: Clear separation between UI, business logic, and services
- **Reusability**: Component composition and utility functions
- **Maintainability**: Organized file structure and consistent patterns
- **Performance**: Optimized rendering and lazy loading

## Directory Structure

### `src/components/`
UI components organized by category:

```
components/
├── views/                  # Page-level containers
│   ├── LandingView.tsx
│   ├── ScribeView.tsx
│   ├── LibraryView.tsx
│   ├── ReaderView.tsx
│   ├── ProfileView.tsx
│   └── ...
├── ui/                     # Reusable UI components
│   ├── Button.tsx
│   ├── Card.tsx
│   └── ...
├── error/                  # Error handling
│   └── ErrorBoundary.tsx
├── Navigation.tsx          # Navigation components
├── BookCard.tsx            # Specialized components
└── ...
```

### `src/hooks/`
Custom React hooks for state and logic management:

- `useViewNavigation.ts` - View navigation state management
- Additional hooks for data fetching, forms, etc.

### `src/services/`
External service integrations:

- `api.ts` - Base API service with fetch utilities
- `gemini.ts` - Google Gemini AI integration
- Future: authentication, file storage, etc.

### `src/types/`
Centralized TypeScript type definitions:

- `index.ts` - All type definitions
- Well-organized interfaces for consistency

### `src/constants/`
Application-level constants:

- View labels and routes
- Configuration values
- Sample data
- Design tokens
- Animation timings

### `src/lib/`
Utility functions:

- `utils.ts` - `cn()` function for class merging
- Additional utility functions for formatting, validation, etc.

### `src/utils/`
General utilities:

- `errors.ts` - Custom error classes and handlers

## Data Flow

```
UI Components
      ↓
  Custom Hooks (useViewNavigation, etc.)
      ↓
  Services (api, gemini)
      ↓
  External APIs (Gemini, etc.)
```

### State Management

Currently using React's built-in state management:
- `useState` for component state
- `useCallback` for memoized callbacks
- Custom hooks for complex state logic

Future: Consider Redux/Zustand if state complexity increases.

## Component Patterns

### View Components
Large, page-level components that render full sections:

```tsx
interface LandingViewProps {
  onStart: () => void;
  onExplore: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onStart, onExplore }) => {
  return (
    <main>
      {/* Page content */}
    </main>
  );
};
```

### UI Components
Reusable, focused components:

```tsx
interface ButtonProps {
  onClick?: () => void;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({ 
  onClick, 
  children, 
  variant = 'primary' 
}) => {
  return (
    <button className={getVariantClasses(variant)} onClick={onClick}>
      {children}
    </button>
  );
};
```

## Styling Approach

### Tailwind CSS v4
- Utility-first CSS framework
- Design tokens defined in `src/constants/index.ts`
- Custom utilities in `src/index.css`
- Responsive design with mobile-first approach

### Design Tokens
Colors, fonts, and animations are defined as constants:

```typescript
export const COLOR_TOKENS = {
  primary: '#77592c',
  secondary: '#864f4f',
  // ...
};

export const FONT_FAMILIES = {
  display: '"Cinzel", serif',
  body: '"Newsreader", serif',
  // ...
};
```

## Error Handling

### Error Boundary
Catches React component errors:

```tsx
<ErrorBoundary>
  <App />
</ErrorBoundary>
```

### Custom Error Classes
Application-specific errors with codes:

```typescript
throw new FileUploadError('File too large', { size: file.size });
throw new TransformationError('AI processing failed');
```

### API Error Handling
Consistent error responses from all API calls:

```typescript
const response = await apiService.get<Data>('/api/data');
if (!response.success) {
  console.error(response.error?.message);
}
```

## Performance Considerations

### Code Splitting
- Vite automatically splits code by route/component
- Dynamic imports for heavy components (future)

### Memoization
- Use `React.memo()` for expensive components
- Use `useCallback()` for stable function references
- Use `useMemo()` for expensive computations

### Animation Performance
- Motion One for GPU-accelerated animations
- Avoid animating layout properties (use `transform` instead)
- Use `will-change` CSS judiciously

## Scaling Guidelines

### Adding New Features

1. **Create Types**
   - Add to `src/types/index.ts`

2. **Create Constants**
   - Add to `src/constants/index.ts`

3. **Create Services** (if API interaction needed)
   - Add to `src/services/`

4. **Create Custom Hooks** (if state logic needed)
   - Add to `src/hooks/`

5. **Create Components**
   - Views in `src/components/views/`
   - Reusable UI in `src/components/ui/`

6. **Update App.tsx**
   - Add routing logic

### Adding New Views

```typescript
// 1. Update types
export type View = '... | newView';

// 2. Create component
export const NewView: React.FC<Props> = ({ onNavigate }) => { /* ... */ };

// 3. Update App.tsx
case 'newView':
  return <NewView />;

// 4. Update Navigation.tsx
const navItems = [
  // ... existing items
  { id: 'newView', label: 'New View', icon: Icon },
];
```

## Testing Strategy

Current: Manual testing with Vite dev server

Future recommendations:
- Unit tests with Vitest
- Component tests with React Testing Library
- E2E tests with Playwright
- Visual regression testing with Chromatic

## API Integration

### Gemini Service
Location: `src/services/gemini.ts`

```typescript
const response = await geminiService.transformManuscript(
  {
    content: text,
    style: 'literary',
    length: 'medium'
  },
  (progress) => console.log(progress)
);
```

### Adding New API Services
1. Create service in `src/services/`
2. Extend `ApiService` if using HTTP
3. Define types in `src/types/`
4. Use in components via hooks

## Environment Configuration

```
.env.local
├── VITE_GEMINI_API_KEY       # Gemini API key
├── VITE_APP_ENV              # Environment (development/production)
├── VITE_API_TIMEOUT          # Request timeout
└── VITE_MAX_FILE_SIZE        # Max upload size
```

Access in code:
```typescript
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
```

## Deployment

### Production Build
```bash
npm run build
```

### Optimization
- Automatic code splitting
- Asset minification
- Tree-shaking
- CSS purging

### Environment Setup
Set environment variables on deployment platform:
- `VITE_GEMINI_API_KEY=...`
- `VITE_APP_ENV=production`

## Future Enhancements

### Short Term
- [ ] Add state management (Redux/Zustand) if needed
- [ ] Implement actual Gemini API integration
- [ ] Add file upload handling
- [ ] Add authentication system

### Medium Term
- [ ] Add database integration for persistence
- [ ] Implement user accounts
- [ ] Add sharing functionality
- [ ] Build API backend

### Long Term
- [ ] Mobile app (React Native)
- [ ] Offline support
- [ ] Collaborative features
- [ ] Advanced AI features

## Best Practices

### Code Organization
- Keep files small (< 300 lines)
- One component per file
- Group related utilities
- Use barrel exports (`index.ts`)

### Naming Conventions
- Components: PascalCase (`MyComponent.tsx`)
- Files: kebab-case for utilities, PascalCase for components
- Types: PascalCase with suffix (`Props`, `State`)
- Constants: UPPER_SNAKE_CASE

### TypeScript
- Always use strict mode
- Define all prop types
- Avoid `any` type
- Use discriminated unions for complex types

### Comments
- Document complex logic
- Add JSDoc comments for public APIs
- Keep comments up-to-date
- Avoid obvious comments

## Troubleshooting

### State Not Updating
- Check if using hooks correctly
- Verify component re-renders
- Check useCallback dependencies

### Styling Not Applied
- Verify Tailwind class names
- Clear dist and rebuild
- Check Tailwind config

### Type Errors
- Run `npm run lint` to check
- Ensure all props are typed
- Check generic type parameters

## Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Motion Documentation](https://motion.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
