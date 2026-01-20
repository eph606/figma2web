# Figma2Web - Real Figma Testing Guide

## 🎯 Overview
This guide will help you test Figma2Web with real Figma designs instead of mock data. You'll install the plugin in Figma, extract real design data, and see it rendered in the web app.

## 📋 Prerequisites
- Figma desktop app or web version
- Local Figma2Web system running (backend on :3001, web on :3000)
- A Figma design file ready for testing

## 🔧 Step 1: Prepare the Figma Plugin

### Build the Plugin
```bash
# In your project root
npm run build --workspace=apps/figma-plugin
```

### Plugin Files Location
After building, your plugin files will be in:
```
apps/figma-plugin/dist/
├── code.js          # Main plugin logic
├── ui.html          # Plugin UI
├── ui.js            # UI React components
└── manifest.json    # Plugin configuration
```

## 🎨 Step 2: Install Plugin in Figma

### Method 1: Development Plugin (Recommended)
1. Open Figma Desktop App
2. Go to **Plugins** → **Development** → **Import plugin from manifest**
3. Navigate to your project folder: `apps/figma-plugin/manifest.json`
4. Click **Open** to install

### Method 2: Manual Installation
1. Copy the entire `apps/figma-plugin/dist/` folder
2. In Figma: **Plugins** → **Development** → **New Plugin**
3. Choose **Import plugin from manifest**
4. Select the `manifest.json` from your copied dist folder

## 🎨 Step 3: Prepare Your Figma Design

### Design Requirements for Best Results
Create a Figma file with these elements:

#### ✅ **Supported Elements**
- **Frames** with Auto Layout (converts to Flexbox)
- **Text layers** with various styles
- **Rectangles** with fills and borders
- **Images** (will be exported as PNG)
- **Groups** for organization
- **Basic prototype interactions**

#### 📐 **Recommended Structure**
```
📄 Page: "Home"
  🖼️ Frame: "Homepage" (1200x800, Auto Layout: Vertical)
    🖼️ Frame: "Header" (Auto Layout: Horizontal)
      📝 Text: "Logo"
      🖼️ Frame: "Navigation" (Auto Layout: Horizontal)
        📝 Text: "Home"
        📝 Text: "About"
        📝 Text: "Contact"
    🖼️ Frame: "Hero Section" (Auto Layout: Vertical)
      📝 Text: "Main Headline" (Large, Bold)
      📝 Text: "Subtitle" (Medium)
      🟦 Rectangle: "CTA Button" (with text)
    🖼️ Frame: "Content" (Auto Layout: Vertical)
      📝 Text: "Body content..."

📄 Page: "About" (Optional)
  🖼️ Frame: "About Page" (similar structure)
```

#### 🎯 **Auto Layout Best Practices**
- Use **Auto Layout** on frames for responsive behavior
- Set proper **spacing** between elements
- Use **Fill** width for responsive elements
- Set **Hug** for content-sized elements
- Add **padding** to frames for proper spacing

#### 🔗 **Add Prototype Interactions**
1. Select an element (like navigation text or button)
2. Click **Prototype** tab
3. Drag to create connection to another frame/page
4. Set interaction: **On Click** → **Navigate to** → Target page

## 🚀 Step 4: Extract Design with Plugin

### Run the Plugin
1. Open your Figma file
2. Go to **Plugins** → **Development** → **Figma2Web**
3. The plugin UI will open

### Configure Plugin Settings
1. **Backend URL**: `http://localhost:3001` (default)
2. **Project ID**: Get this from your web app
   - Go to http://localhost:3000
   - Create a new project or use existing one
   - Copy the project ID from the URL or project page

### Extract the Design
1. Click **"Extract Design"** button
2. Wait for extraction to complete
3. Review the extraction summary:
   - Number of pages found
   - Number of nodes extracted
   - Number of assets exported
   - Number of interactions detected

### Upload to Backend
1. Enter your **Project ID**
2. Click **"Upload to Backend"**
3. Wait for upload confirmation
4. Check for any warnings or errors

## 🌐 Step 5: Test in Web App

### View Your Project
1. Go to http://localhost:3000/projects/[your-project-id]
2. You should see:
   - **Project info** with real counts
   - **Pages list** from your Figma file
   - **Live preview** in iframe

### Test the Preview
1. The preview should show your actual Figma design
2. Test interactions (navigation, buttons)
3. Check responsive behavior
4. Verify styling matches Figma

### Publish Your Site
1. Click **"Publish Site"** button
2. Get the immutable published URL
3. Test the published version
4. Share the URL to verify external access

### Export Next.js Project
1. Click **"Download Next.js Project"**
2. Extract the downloaded ZIP file
3. Run locally:
   ```bash
   cd extracted-project
   npm install
   npm run dev
   ```
4. Verify it runs on http://localhost:3000

## 🐛 Step 6: Troubleshooting

### Common Issues & Solutions

#### Plugin Not Loading
- Check if Figma desktop app is updated
- Rebuild plugin: `npm run build --workspace=apps/figma-plugin`
- Reimport the manifest.json

#### Extraction Errors
- Ensure frames have proper names
- Check for unsupported elements (complex masks, etc.)
- Verify Auto Layout is properly configured
- Look at plugin console for detailed errors

#### Preview Not Showing
- Check backend is running on port 3001
- Verify project ID is correct
- Check browser console for errors
- Ensure CORS is properly configured

#### Styling Issues
- Verify Auto Layout is used in Figma
- Check if colors are properly defined
- Ensure text styles are applied correctly
- Review compiler warnings in backend logs

#### Interactions Not Working
- Verify prototype connections exist in Figma
- Check interaction types are supported
- Ensure target frames/pages exist
- Review interactions in extracted JSON

## 📊 Step 7: Validation Checklist

### ✅ Design Extraction
- [ ] All pages extracted correctly
- [ ] Frame hierarchy preserved
- [ ] Text content and styling captured
- [ ] Colors and backgrounds applied
- [ ] Auto Layout converted to flexbox
- [ ] Assets exported properly

### ✅ Web Preview
- [ ] Preview loads without errors
- [ ] Layout matches Figma design
- [ ] Typography is correct
- [ ] Colors and styling applied
- [ ] Responsive behavior works
- [ ] Interactions function properly

### ✅ Published Site
- [ ] Published URL is accessible
- [ ] Site is immutable (doesn't change)
- [ ] All functionality works
- [ ] Can be shared externally

### ✅ Next.js Export
- [ ] ZIP downloads successfully
- [ ] Project structure is complete
- [ ] npm install works without errors
- [ ] npm run dev starts successfully
- [ ] All pages render correctly
- [ ] Interactions work in exported project

## 🎨 Sample Figma File Structure

Create a test file with this structure for best results:

```
🎨 Figma File: "Landing Page Test"

📄 Page: "Home"
  🖼️ Frame: "Homepage" (1200px width, Auto Layout: Vertical, 0px gap)
    🖼️ Frame: "Header" (Fill width, Auto Layout: Horizontal, 24px gap, 20px padding)
      📝 Text: "MyBrand" (24px, Bold, #1a1a1a)
      🖼️ Frame: "Nav" (Auto Layout: Horizontal, 32px gap)
        📝 Text: "Home" (16px, Medium, #666) → Link to Home
        📝 Text: "About" (16px, Medium, #666) → Link to About
        📝 Text: "Contact" (16px, Medium, #666)
    
    🖼️ Frame: "Hero" (Fill width, 400px height, Auto Layout: Vertical, 24px gap, 80px padding)
      📝 Text: "Welcome to Our Site" (48px, Bold, #ffffff)
      📝 Text: "Beautiful designs made simple" (20px, Regular, #cccccc)
      🟦 Rectangle: "CTA Button" (Auto Layout, 16px padding, #3b82f6 background, 8px radius)
        📝 Text: "Get Started" (16px, Medium, #ffffff) → Link to About

📄 Page: "About"
  🖼️ Frame: "About Page" (1200px width, Auto Layout: Vertical, 40px gap, 40px padding)
    📝 Text: "About Us" (36px, Bold, #1a1a1a)
    📝 Text: "We create amazing web experiences..." (18px, Regular, #666)
```

## 🔄 Iterative Testing Process

1. **Start Simple**: Begin with basic frames and text
2. **Add Complexity**: Gradually add more elements and styling
3. **Test Frequently**: Extract and preview after each major change
4. **Refine Design**: Adjust based on preview results
5. **Optimize**: Fine-tune for best web conversion

## 📝 Notes for Production Use

- **Performance**: Large files may take longer to extract
- **Limitations**: Complex Figma features may not convert perfectly
- **Fallbacks**: Unsupported elements will be simplified
- **Validation**: Always test exported projects locally
- **Iteration**: Use feedback to improve Figma designs

This guide will help you transition from mock data to real Figma designs and validate the complete Figma2Web workflow!