# Contributing to Lumina Chronicles

Thank you for your interest in contributing! This guide will help you get started.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone <your-fork-url>`
3. Install dependencies: `npm install`
4. Create a feature branch: `git checkout -b feature/your-feature`
5. Make your changes
6. Test thoroughly
7. Commit with clear messages
8. Push to your fork
9. Open a Pull Request

## Development Workflow

```bash
# Start development server
npm run dev

# Type checking
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

## Code Standards

### TypeScript
- Use strict mode
- Define all types explicitly
- Avoid `any` type
- Use interfaces for object shapes

### React
- Use functional components
- Prefer custom hooks for logic
- Memoize expensive components
- Keep components under 300 lines

### Tailwind CSS
- Use utility-first approach
- Prefer design tokens from constants
- Avoid inline styles
- Organize classes logically

### File Structure
- One component per file
- Use descriptive filenames
- Group related files together
- Use barrel exports for directories

## Commit Messages

Follow conventional commits:
```
feat: Add new feature
fix: Fix bug
docs: Update documentation
style: Format code
refactor: Refactor code
perf: Improve performance
test: Add tests
```

## Pull Request Process

1. Update documentation if needed
2. Add tests if applicable
3. Ensure all checks pass
4. Request review from maintainers
5. Address feedback promptly

## Reporting Issues

Include:
- Clear description of the issue
- Steps to reproduce
- Expected behavior
- Actual behavior
- Environment details (OS, Node version, etc.)

## Questions?

Open a discussion or issue with your question. We're here to help!
