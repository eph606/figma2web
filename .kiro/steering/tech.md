# Technology Stack

## Build System
- **Monorepo**: npm workspaces + Turbo for build orchestration
- **Package Manager**: npm with workspace protocol for internal dependencies
- **TypeScript**: v5.0+ across all packages and apps

## Frontend Stack
- **Framework**: Next.js 14 with App Router
- **UI Library**: React 18
- **Styling**: Tailwind CSS with PostCSS and Autoprefixer
- **Build Tool**: Next.js built-in bundler
- **Type Checking**: TypeScript with strict mode

## Backend Stack
- **Runtime**: Node.js with TypeScript
- **Framework**: Fastify with CORS and multipart support
- **Database**: In-memory (MVP) → PostgreSQL (production)
- **Storage**: File-based (MVP) → AWS S3 (production)
- **Build Tool**: tsc (TypeScript compiler)
- **Dev Tool**: tsx with watch mode

## Figma Plugin Stack
- **Build Tool**: Vite with React plugin
- **UI Framework**: React 18
- **Figma API**: @types/figma for type definitions
- **Bundle Target**: Figma plugin environment

## Shared Packages
- **@figma2web/core**: Schema types, compiler, utilities
- **@figma2web/codegen-nextjs**: Next.js project generation

## Common Commands

### Development
```bash
# Start all services
npm run dev

# Start individual services
npm run dev --workspace=apps/backend    # Backend API (port 3001)
npm run dev --workspace=apps/web        # Web app (port 3000)
npm run dev --workspace=apps/figma-plugin  # Plugin build watch
```

### Build & Type Checking
```bash
# Build all packages and apps
npm run build

# Type check all TypeScript
npm run type-check

# Lint all code
npm run lint
```

### Demo & Testing
```bash
# Seed demo data
npm run seed
```

## Key Dependencies
- **fastify**: Web framework for backend API
- **pg**: PostgreSQL client
- **aws-sdk**: AWS services integration
- **uuid**: Unique identifier generation
- **tailwindcss**: Utility-first CSS framework
- **tsx**: TypeScript execution for development