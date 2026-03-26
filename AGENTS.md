# AGENTS.md - Ingeobras

## Project Overview

Ingeobras is a Laravel + React 19 application using Inertia.js, Tailwind CSS v4, and TypeScript. The frontend lives in `resources/js/`.

## Build Commands

```bash
npm run dev          # Start Vite dev server
npm run build        # Build for production
npm run build:ssr   # Build with SSR support
npm run lint        # Run ESLint with auto-fix
npm run types       # TypeScript type checking (tsc --noEmit)
npm run format      # Format code with Prettier
npm run format:check  # Check formatting without modifying
```

**No test framework configured** - tests would need to be added (Vitest recommended).

## Code Style Guidelines

### TypeScript

- Use strict mode enabled
- Use `import type` for type-only imports (enforced by ESLint rule)
- Enable `noImplicitAny: true`
- Use `jsx: "react-jsx"` (automatic JSX transform, no need to import React)

### Imports

**Order (enforced by ESLint):**
1. Built-in (Node.js: `path`, `fs`, etc.)
2. External (`react`, `@inertiajs/react`, `lucide-react`)
3. Internal (`@/lib/utils`, `@/components/...`)
4. Parent (`../Component`)
5. Sibling (`./Component`)
6. Index (`./index`)

Within each group: alphabetical, case-insensitive.

**Example:**
```typescript
import { useState } from 'react';
import type { ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import { UserCard } from './user-card';
import { UserList } from './user-list';
```

### Naming Conventions

- **Components**: PascalCase (`Button`, `UserCard`, `AppSidebar`)
- **Hooks**: camelCase with `use` prefix (`useMobile`, `useAppearance`)
- **Utilities**: camelCase (`cn`, `toUrl`, `formatDate`)
- **Types/Interfaces**: PascalCase (`UserProps`, `NavigationItem`)
- **Files**: PascalCase for components (`.tsx`), camelCase for utilities (`.ts`)

### Component Patterns

**Use CVA (class-variance-authority) for variant components:**
```typescript
import { cva, type VariantProps } from 'class-variance-authority';

const buttonVariants = cva('base classes', {
  variants: {
    variant: { default: '...', destructive: '...' },
    size: { default: '...', sm: '...' },
  },
  defaultVariants: { variant: 'default', size: 'default' },
});
```

**Use Radix UI for accessible primitives:**
- Dialog, Dropdown, Select, Tooltip, etc. from `@radix-ui/react-*`

**Use tailwind-merge + clsx for className composition:**
```typescript
import { cn } from '@/lib/utils';

<Component className={cn('base', condition && 'conditional')} />
```

### React Patterns

- Use functional components with TypeScript
- Use hooks (`useState`, `useEffect`, `useCallback`)
- Avoid default exports - prefer named exports
- Use `asChild` prop pattern for polymorphic components

### Tailwind CSS v4

- Uses `@tailwindcss/vite` plugin
- No `tailwind.config.js` needed (CSS-first configuration)
- Use arbitrary values: `h-[calc(100vh-2rem)]`
- Use `@theme` directive for custom values in CSS

### Error Handling

- Use try/catch for async operations
- Display errors via `usePage().props.errors` from Inertia
- Use error boundaries for React error handling

### ESLint Configuration

The project uses ESLint flat config with:
- `@eslint/js` - base rules
- `typescript-eslint` - TypeScript support
- `eslint-plugin-react` - React rules
- `eslint-plugin-react-hooks` - React hooks rules
- `eslint-plugin-import` - Import order rules
- `eslint-config-prettier` - Disable conflicting Prettier rules

Ignored directories: `vendor`, `node_modules`, `public`, `bootstrap/ssr`

### Formatter

- Uses Prettier with `prettier-plugin-tailwindcss`
- Configured to format `resources/` directory
- Run `npm run format` to format code

## File Structure

```
resources/js/
├── app.tsx              # Root component
├── ssr.tsx             # SSR entry point
├── components/
│   ├── ui/             # Shadcn-style UI components
│   ├── *.tsx           # Feature components
│   └── app-*.tsx       # App-level components
├── pages/
│   ├── auth/           # Authentication pages
│   ├── dashboard/      # Dashboard pages
│   └── settings/       # Settings pages
├── hooks/              # Custom React hooks
├── lib/                 # Utilities (utils.ts, api.ts)
├── routes/             # Inertia route definitions
├── types/              # TypeScript type definitions
└── layouts/             # Page layouts
```

## Path Aliases

- `@/*` resolves to `resources/js/*`
- Use `@/lib/utils` instead of `../lib/utils`

## Development Notes

- Uses `@inertiajs/react` for server-side rendering
- Laravel Fortify for authentication
- Two-factor authentication support via `@/hooks/use-two-factor-auth.ts`
- Appearance/theme support via `@/hooks/use-appearance.tsx`