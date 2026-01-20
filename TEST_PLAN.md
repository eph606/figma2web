# Figma2Web Test Plan

## Manual Testing Checklist

### 1. Setup & Installation

- [ ] Clone repository
- [ ] Run `npm install` successfully
- [ ] All packages build without errors
- [ ] Development servers start on correct ports

### 2. Backend API Testing

#### Project Management
- [ ] Create new project via POST `/api/projects`
- [ ] List projects via GET `/api/projects`
- [ ] Get single project via GET `/api/projects/:id`
- [ ] 404 for non-existent project

#### Design Import
- [ ] Import mock snapshot via POST `/api/projects/:id/import`
- [ ] Verify compilation warnings are returned
- [ ] Get latest snapshot via GET `/api/projects/:id/snapshot/latest`
- [ ] Verify compiled data is stored

#### Publishing
- [ ] Publish project via POST `/api/projects/:id/publish`
- [ ] Verify immutable published URL is created
- [ ] Access published site via GET `/p/:slug/*`
- [ ] Verify published site renders correctly

#### Export
- [ ] Generate Next.js export via POST `/api/projects/:id/export/nextjs`
- [ ] Download zip file via GET download URL
- [ ] Verify zip contains complete Next.js project

### 3. Web Application Testing

#### Dashboard
- [ ] Homepage loads and shows project list
- [ ] Empty state shows when no projects
- [ ] Create new project button works
- [ ] Project cards display correctly

#### Project Creation
- [ ] New project form validates input
- [ ] Project is created successfully
- [ ] Redirects to project page with correct ID
- [ ] Project ID is displayed for plugin use

#### Project View (No Design)
- [ ] Shows "no design imported" state
- [ ] Displays project ID prominently
- [ ] Shows import instructions
- [ ] All UI elements render correctly

#### Project View (With Design)
- [ ] Preview iframe loads design correctly
- [ ] Project info sidebar shows correct stats
- [ ] Pages list displays all pages
- [ ] Publish button works and shows success
- [ ] Export button triggers download
- [ ] Published site link opens in new tab

### 4. Runtime Renderer Testing

#### Preview Mode
- [ ] `/preview/:projectId` loads design
- [ ] All pages render correctly
- [ ] Navigation between pages works
- [ ] Interactions trigger correctly
- [ ] Responsive behavior works

#### Published Sites
- [ ] `/p/:slug` loads immutable version
- [ ] All functionality same as preview
- [ ] URL doesn't change after republishing
- [ ] 404 for invalid slugs

### 5. Figma Plugin Testing

#### UI Components
- [ ] Plugin UI loads in Figma
- [ ] Backend URL input works
- [ ] Project ID input validates
- [ ] Extract button triggers extraction
- [ ] Upload button sends to backend
- [ ] Status messages display correctly
- [ ] Close button works

#### Design Extraction (Mock)
- [ ] Plugin extracts basic frame structure
- [ ] Text nodes are captured with styling
- [ ] Rectangle nodes include fills/borders
- [ ] Auto Layout converts to flex properties
- [ ] Basic interactions are detected
- [ ] Assets are exported as base64

### 6. Next.js Export Testing

#### Generated Project Structure
- [ ] Complete Next.js 14 project structure
- [ ] All required dependencies in package.json
- [ ] TypeScript configuration is valid
- [ ] Tailwind CSS is configured
- [ ] App Router structure is correct

#### Generated Code Quality
- [ ] Components compile without errors
- [ ] Runtime renderer works correctly
- [ ] All pages are accessible
- [ ] Interactions function properly
- [ ] Responsive design works
- [ ] No console errors

#### Local Development
- [ ] `npm install` completes successfully
- [ ] `npm run dev` starts development server
- [ ] All pages load without errors
- [ ] Navigation works between pages
- [ ] Interactions trigger correctly
- [ ] Build process (`npm run build`) succeeds

### 7. Schema & Compiler Testing

#### Design AST Validation
- [ ] Mock snapshot follows schema correctly
- [ ] All required fields are present
- [ ] Node relationships are valid
- [ ] Asset references work correctly

#### Compilation Process
- [ ] Figma layout converts to CSS flexbox
- [ ] Styles are normalized correctly
- [ ] Warnings are generated for unsupported features
- [ ] Compiled output is valid

### 8. Error Handling

#### API Errors
- [ ] 404 responses for missing resources
- [ ] 400 responses for invalid input
- [ ] 500 responses include error messages
- [ ] CORS headers allow frontend access

#### Frontend Errors
- [ ] Loading states display correctly
- [ ] Error messages are user-friendly
- [ ] Failed requests don't crash UI
- [ ] Network errors are handled gracefully

#### Plugin Errors
- [ ] Invalid project ID shows error
- [ ] Network failures are reported
- [ ] Extraction errors are displayed
- [ ] Plugin doesn't crash Figma

### 9. Performance Testing

#### Load Times
- [ ] Dashboard loads quickly
- [ ] Preview renders in reasonable time
- [ ] Export generation completes promptly
- [ ] Published sites load fast

#### Resource Usage
- [ ] Memory usage stays reasonable
- [ ] No memory leaks in long sessions
- [ ] File sizes are optimized
- [ ] Network requests are efficient

### 10. Cross-Browser Testing

#### Supported Browsers
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

#### Mobile Testing
- [ ] Responsive design works on mobile
- [ ] Touch interactions function
- [ ] Performance is acceptable
- [ ] UI is usable on small screens

## Automated Test Setup (Future)

### Unit Tests
- Core schema validation
- Compiler logic
- Utility functions
- Component rendering

### Integration Tests
- API endpoint functionality
- Database operations
- File storage operations
- Code generation

### E2E Tests
- Complete user workflows
- Plugin integration
- Export functionality
- Published site access

### Performance Tests
- Load testing for API
- Memory usage monitoring
- Bundle size analysis
- Rendering performance

## Test Data

### Mock Figma Design
Use `examples/mock-snapshot.json` which includes:
- 2 pages (Home, About)
- Nested frame structure
- Text with various styles
- Auto Layout examples
- Basic interactions
- Responsive breakpoints

### Demo Project
- ID: `demo-project-1`
- Pre-seeded with mock data
- Available after running `npm run seed`

## Success Criteria

### MVP Requirements Met
- ✅ Import Figma design (via mock data)
- ✅ Runtime preview rendering
- ✅ Immutable publishing
- ✅ Next.js project export
- ✅ Basic interactions work
- ✅ Responsive behavior

### Quality Standards
- No critical bugs in core workflows
- Reasonable performance for MVP
- Clean, maintainable code
- Proper error handling
- User-friendly interface

### Production Readiness
- All manual tests pass
- Documentation is complete
- Deployment instructions work
- Security considerations addressed
- Monitoring and logging in place