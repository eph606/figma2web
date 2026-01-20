# Figma2Web

A production-minded system that turns Figma designs + basic prototype interactions into runtime-rendered hosted websites and downloadable Next.js projects.

## Architecture

This is a monorepo with 3 main applications:

- **apps/figma-plugin** - Figma plugin for extracting designs
- **apps/backend** - Node.js API server with storage and compilation
- **apps/web** - Next.js web application for preview/publish/download

Plus shared packages:

- **packages/core** - Schema types, compiler, and utilities
- **packages/codegen-nextjs** - Next.js project generation

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development

```bash
# Start all services
npm run dev

# Or start individually:
npm run dev --workspace=apps/backend    # Backend API (port 3001)
npm run dev --workspace=apps/web        # Web app (port 3000)
npm run dev --workspace=apps/figma-plugin  # Plugin build
```

### 3. Demo Flow

1. **Create Project**: Go to http://localhost:3000 and create a new project
2. **Get Project ID**: Copy the project ID from the project page
3. **Import Design**: Use the Figma plugin (or mock data) to import a design
4. **Preview**: View the runtime-rendered preview
5. **Publish**: Create an immutable published version
6. **Export**: Download a complete Next.js project

## Features

### Supported Figma Elements (MVP)
- ✅ Frames (Auto Layout → Flexbox)
- ✅ Text with basic styling
- ✅ Rectangles with fills and borders
- ✅ Images (PNG export)
- ✅ Groups and basic nesting
- ✅ Basic interactions (onClick navigation)

### Interactions Supported
- ✅ Navigate to page
- ✅ Open/close overlays
- ✅ Scroll to element

### Export Features
- ✅ Complete Next.js 14 project with App Router
- ✅ Tailwind CSS styling
- ✅ TypeScript support
- ✅ Responsive design
- ✅ Interactive prototyping
- ✅ Optimized for immediate local development

## Development

### Project Structure

```
figma2web/
├── apps/
│   ├── figma-plugin/     # Figma plugin (TypeScript + React)
│   ├── backend/          # API server (Fastify + TypeScript)
│   └── web/              # Web app (Next.js + TypeScript)
├── packages/
│   ├── core/             # Shared types and utilities
│   └── codegen-nextjs/   # Next.js code generation
└── package.json          # Workspace root
```

### Key Technologies

- **Monorepo**: npm workspaces + Turbo
- **Frontend**: Next.js 14, React 18, Tailwind CSS
- **Backend**: Fastify, TypeScript
- **Plugin**: Figma Plugin API, React, Vite
- **Storage**: File-based (MVP) → S3 (production)
- **Database**: In-memory (MVP) → PostgreSQL (production)

### API Endpoints

```
POST /api/projects                    # Create project
GET  /api/projects                    # List projects
GET  /api/projects/:id                # Get project
POST /api/projects/:id/import         # Import Figma data
GET  /api/projects/:id/snapshot/latest # Get latest design
POST /api/projects/:id/publish        # Publish immutable version
POST /api/projects/:id/export/nextjs  # Generate Next.js export
GET  /preview/:projectId/*            # Runtime preview
GET  /p/:slug/*                       # Published sites
```

### Schema

The core schema (`packages/core/src/schema.ts`) defines a stable Design AST that normalizes Figma's complex node structure into a web-friendly format:

- **ProjectSnapshot**: Complete design with pages, nodes, assets, interactions
- **Node**: Unified node type with layout, style, and content
- **Layout**: Flexbox-first with absolute positioning fallback
- **Interactions**: Simple event → action mapping

## Production Deployment

### Backend
- Replace in-memory database with PostgreSQL
- Replace file storage with S3 or similar
- Add proper authentication
- Add rate limiting and validation
- Set up monitoring and logging

### Frontend
- Deploy to Vercel/Netlify
- Configure environment variables
- Set up CI/CD pipeline

### Plugin
- Publish to Figma Community
- Add proper error handling
- Implement asset optimization

## Testing

### Manual Test Plan

1. **Plugin Import**:
   - Create simple Figma design with frames, text, rectangles
   - Use Auto Layout for responsive behavior
   - Add basic prototype interactions
   - Extract via plugin → verify JSON structure

2. **Web App Flow**:
   - Create project → get ID
   - Import design → verify preview renders
   - Publish → verify immutable URL works
   - Export → verify Next.js project runs locally

3. **Generated Next.js**:
   - `npm install && npm run dev`
   - Verify all pages render correctly
   - Test interactions work
   - Check responsive behavior

### Automated Tests (Future)

- Unit tests for compiler logic
- Integration tests for API endpoints
- E2E tests for full workflow
- Visual regression tests for renderer

## Limitations (MVP Scope)

- No complex Figma features (masks, blend modes, etc.)
- Limited interaction types
- No real-time collaboration
- No version history
- Simplified responsive behavior
- No component variants
- No advanced animations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes with tests
4. Submit a pull request

## License

MIT License - see LICENSE file for details.