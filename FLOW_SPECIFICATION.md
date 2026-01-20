# Figma2Web Flow Specification
*A Complete Guide for Non-Technical Founders*

## Product Goal
Figma2Web turns a Figma design into:
1. A runtime-rendered hosted website (like Framer, very simple UI)
2. A downloadable Next.js project ("Download Project")

---

### 1. System Overview (High Level)

- **User creates a design in Figma** with frames, text, images, and basic interactions
- **User runs our Figma plugin** to extract the design data into a structured format
- **System converts Figma data** into web-friendly layout and styling rules
- **System generates a live preview website** that works immediately in any browser
- **User can publish the website** to get a permanent, shareable URL
- **User can download a complete Next.js project** that runs locally with `npm run dev`
- **Everything happens without writing any code** - it's all visual and automated

---

### 2. Actors (Who is involved)

**User**: The person who designed something in Figma and wants to turn it into a website

**Figma**: The design tool where the original design lives (frames, text, images, interactions)

**Figma Plugin**: A small program that runs inside Figma to read the design and extract all the data

**Web App**: The main website where users manage projects, see previews, and download files

**Backend Server**: The behind-the-scenes system that stores data, processes designs, and generates files

**Runtime Renderer**: The system that takes design data and displays it as a working website

**Code Exporter**: The system that creates a complete Next.js project with all files and folders

---

### 3. Core User Flow (End-to-End)

1. User opens the Figma2Web web app in their browser
2. User clicks "Create New Project" 
3. System creates a unique project with an ID (like "proj_abc123")
4. User sees a project page with instructions and a project ID
5. User opens their Figma design file
6. User runs the Figma2Web plugin from Figma's plugin menu
7. User enters their project ID into the plugin
8. Plugin reads all frames, text, images, and interactions from the Figma file
9. Plugin converts Figma data into a structured format (JSON)
10. Plugin sends this data to our backend server
11. Backend server processes the data and saves it as a "snapshot"
12. User refreshes their project page in the web app
13. User sees their design rendered as a live website preview
14. User can click "Publish" to create a permanent, shareable URL
15. User can click "Download Project" to get a complete Next.js project
16. User downloads a ZIP file with all website files
17. User can run `npm install` and `npm run dev` to see their website locally

---

### 4. Detailed Sub-Flows

#### 4.1 Project Creation Flow

**Steps:**
1. User visits the web app homepage
2. User clicks "Create New Project"
3. User enters a project name (like "My Portfolio")
4. System generates a unique project ID
5. System creates a project record in the database
6. User is redirected to the project management page

**Inputs:** Project name
**Outputs:** Project ID, project management URL
**What is saved:** Project metadata (name, creation date, unique ID)

#### 4.2 Figma Import Flow

**What the plugin reads from Figma:**
- All frames (these become web pages)
- Text elements with fonts, sizes, colors
- Rectangle shapes with fills and borders
- Images (exported as PNG files)
- Groups and nested elements
- Prototype interactions (click to navigate, open overlays)

**What data is extracted:**
- Layout information (position, size, spacing)
- Style information (colors, fonts, borders)
- Content (text strings, image references)
- Interaction rules (when X is clicked, go to page Y)

**How data is converted:**
- Figma's complex layout system becomes simple web layout rules
- Auto Layout frames become flexbox containers
- Absolute positioned elements keep their exact positions
- Colors become CSS color codes
- Fonts become web-safe font families

**Where data is sent:**
- Plugin packages everything into JSON format
- JSON is sent to backend server via secure API
- Server validates and stores the data as a "snapshot"

#### 4.3 Design Compilation Flow

**What "compile" means:**
Converting Figma's design language into web browser language

**How Figma layout becomes web layout:**
- Figma Auto Layout → CSS Flexbox (responsive, flexible)
- Figma absolute positioning → CSS absolute positioning (fixed positions)
- Figma constraints → CSS responsive rules
- Figma text styles → CSS font properties

**Rules applied:**
1. Try flexbox first (works on all screen sizes)
2. Fall back to absolute positioning if needed
3. Convert Figma colors to web colors
4. Optimize images for web loading
5. Create navigation between pages

#### 4.4 Runtime Preview Flow (Framer-like)

**How preview URLs work:**
- Each project gets a preview URL like `yoursite.com/preview/proj_abc123`
- URL loads a special renderer that reads the project's JSON data
- Renderer builds the website in real-time using the design data

**How the page is rendered from JSON:**
- System reads the JSON snapshot
- Creates HTML elements for each Figma frame/text/image
- Applies CSS styles based on Figma styling
- Sets up page navigation and interactions

**How interactions work at runtime:**
- Click events are attached to elements that had Figma interactions
- Navigation changes the URL and loads different page data
- Overlays are shown/hidden based on interaction rules
- Scroll actions move the page to specific elements

#### 4.5 Publish Flow

**What "publish" means:**
Creating a permanent, unchanging version of the website that anyone can visit

**What becomes immutable:**
- The design snapshot (cannot be changed)
- All images and assets (frozen in time)
- The website URL (permanent link)

**How shareable URLs are created:**
- System generates a unique slug (like "my-portfolio-v1")
- Creates a public URL like `yoursite.com/p/my-portfolio-v1`
- This URL works forever and shows the exact design from publish time

#### 4.6 Export to Next.js Flow

**What files are generated:**
- Complete Next.js project structure
- React components for each page
- CSS files with all styling
- Image files optimized for web
- Configuration files for local development

**How assets are included:**
- All images are downloaded and included in the project
- Fonts are configured to load from web or local files
- Icons and graphics are converted to web formats

**How routing is created:**
- Each Figma page becomes a Next.js page file
- Navigation between pages uses Next.js routing
- URLs match the page names from Figma

**What the user downloads:**
- A ZIP file containing the complete project
- README file with setup instructions
- All necessary files to run the website locally

**What happens when user runs `npm run dev`:**
- Next.js starts a local development server
- Website opens in browser at `localhost:3000`
- All pages and interactions work exactly like the preview
- User can modify files to customize further

---

### 5. Data Objects (Conceptual, Not Code)

**Project:**
Think of this like a folder that contains everything about one website. It has a name, creation date, and unique ID.

**Snapshot:**f
Like taking a photo of your Figma design at a specific moment. Contains all the design data, layout rules, and interactions at that point in time.

**Node:**
Each element in your design (a text box, image, button, or frame). Like individual LEGO blocks that make up your website.

**Asset:**
Any file your design needs - images, icons, fonts. Like the materials needed to build your website.

**Interaction:**
A rule about what happens when someone uses your website. Like "when someone clicks this button, go to the contact page."

**Page/Route:**
Each screen or page in your design. Like different rooms in a house - each has its own URL and content.

---

### 6. Error & Validation Flow

**What happens if unsupported Figma features are used:**
- Plugin shows a warning list of unsupported elements
- Unsupported elements are either ignored or converted to basic shapes
- User gets a report of what was changed or skipped

**What warnings the plugin should show:**
- "Masks and blend modes will be ignored"
- "Complex animations will become static"
- "Custom fonts may fall back to web-safe fonts"
- "Some effects may not translate perfectly"

**What the backend rejects:**
- Files that are too large (over size limits)
- Invalid or corrupted design data
- Projects without any valid frames or content

**What the user sees when something fails:**
- Clear error messages in plain English
- Suggestions for how to fix the problem
- Option to try again or contact support
- Partial results when possible (some pages work, others don't)

---

### 7. MVP Boundaries (What is NOT supported)

**Features intentionally excluded:**
- Complex Figma effects (masks, blend modes, advanced shadows)
- Custom animations and micro-interactions
- Component variants and design systems
- Real-time collaboration features
- Version history and branching
- Custom domains for published sites
- Advanced responsive breakpoints
- Form handling and data collection

**Why they are excluded:**
- Too complex for MVP scope
- Require additional infrastructure
- Not essential for basic website creation
- Can be added in future versions

**How the system should respond if they appear:**
- Show friendly warnings during import
- Convert to simpler alternatives when possible
- Document what was changed in the export
- Provide upgrade path for future features

---

### 8. Future Expansion Hooks (No implementation)

**Component variants:**
Allow Figma components with multiple states (hover, active, disabled) to become interactive web components.

**Animations:**
Support Figma's Smart Animate and custom transitions to create smooth, animated websites.

**CMS / dynamic data:**
Connect designs to content management systems so text and images can be updated without redesigning.

**Custom domains:**
Allow users to publish their sites on their own domain names instead of our platform URLs.

---

### How to Use This Document

**For non-technical founders:**
1. Use this as your "source of truth" when explaining the product to developers
2. Reference specific sections when discussing features or limitations
3. Share relevant flows when planning development priorities
4. Use the error handling section to plan user experience

**When building with AI tools:**
1. Copy relevant sections into your AI prompts
2. Reference specific flows when asking for implementation help
3. Use the data objects section to understand what needs to be stored
4. Reference the MVP boundaries to stay focused on essential features

**Remember:** This document describes WHAT happens and WHY, not HOW to code it. Use this as your blueprint, then work with developers or AI tools to figure out the technical implementation.