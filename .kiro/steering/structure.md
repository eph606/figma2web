# Project Structure

## Monorepo Organization

```
figma2web/
├── apps/                    # Applications
│   ├── figma-plugin/       # Figma plugin (TypeScript + React)
│   ├── backend/            # API server (Fastify + TypeScript)
│   └── web/                # Web app (Next.js + TypeScript)
├── packages/               # Shared packages
│   ├── core/              # Shared types and utilities
│   └── codegen-nextjs/    # Next.js code generation
├── examples/              # Demo data and examples
├── scripts/               # Build and utility scripts
└── package.json           # Workspace root
```

## Application Structure

### apps/figma-plugin/
- `src/code.ts` - Main plugin logic (runs in Figma)
- `src/ui.tsx` - Plugin UI (React components)
- `src/ui.html` - Plugin UI container
- `manifest.json` - Figma plugin configuration
- `vite.config.ts` - Build configuration

### apps/backend/
- `src/server.ts` - Main Fastify server
- `src/services/` - Business logic services
  - `database.ts` - Database operations
  - `storage.ts` - File/asset storage
- `.env.example` - Environment variables template

### apps/web/
- `src/app/` - Next.js App Router structure
  - `layout.tsx` - Root layout
  - `page.tsx` - Home page
  - `projects/` - Project-related pages
    - `new/page.tsx` - Create project
    - `[id]/page.tsx` - Project detail
- `src/components/` - Reusable React components
  - `ProjectList.tsx` - Project listing
  - `ProjectView.tsx` - Project viewer
- `globals.css` - Global styles
- `tailwind.config.js` - Tailwind configuration

## Shared Packages

### packages/core/
- `src/schema.ts` - Core data types and Design AST
- `src/compiler.ts` - Figma → Design AST conversion
- `src/utils.ts` - Shared utilities
- `src/index.ts` - Package exports

### packages/codegen-nextjs/
- `src/generator.ts` - Next.js project generation logic
- `src/index.ts` - Package exports

## Key Conventions

### File Naming
- TypeScript files use `.ts` extension
- React components use `.tsx` extension
- Configuration files use appropriate extensions (`.json`, `.js`)
- Environment files use `.env` prefix

### Import Patterns
- Internal packages use workspace protocol: `@figma2web/core`
- Relative imports for local files
- Absolute imports from node_modules

### API Structure
- RESTful endpoints under `/api/`
- Project-scoped routes: `/api/projects/:id/`
- Preview routes: `/preview/:projectId/`
- Published routes: `/p/:slug/`

### Component Organization
- Components in `src/components/` directory
- Page components in App Router structure
- Shared types in core package
- Business logic in service files