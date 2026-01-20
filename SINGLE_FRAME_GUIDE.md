# Single Frame Extraction Guide

## 🎯 **New Workflow: Select & Extract Single Frame**

Instead of extracting entire Figma files, you can now select a specific frame and create a focused single-page website.

## 📐 **Create a Test Frame in Figma**

### **Frame: "Landing Page"**
- **Size**: 1200 × 800px
- **Auto Layout**: Vertical
- **Gap**: 0px
- **Fill**: #ffffff

#### **Structure**:
```
🖼️ Frame: "Landing Page" (1200×800, Auto Layout: Vertical)
  🖼️ Frame: "Header" (Fill width, Auto Layout: Horizontal, 24px gap, 20px padding)
    📝 Text: "MyBrand" (24px, Bold, #1e293b)
    🖼️ Frame: "Nav" (Auto Layout: Horizontal, 32px gap)
      📝 Text: "Home" (16px, Medium, #666)
      📝 Text: "About" (16px, Medium, #666)
      📝 Text: "Contact" (16px, Medium, #666)
  
  🖼️ Frame: "Hero" (Fill width, 400px height, Auto Layout: Vertical, 24px gap, 80px padding)
    📝 Text: "Welcome to Our Site" (48px, Bold, #ffffff)
    📝 Text: "Beautiful designs made simple" (20px, Regular, #cccccc)
    🟦 Rectangle: "CTA Button" (Auto Layout, 16px padding, #3b82f6, 8px radius)
      📝 Text: "Get Started" (16px, Medium, #ffffff)
  
  🖼️ Frame: "Content" (Fill width, Auto Layout: Vertical, 40px gap, 40px padding)
    📝 Text: "About Our Service" (32px, Bold, #1e293b)
    📝 Text: "We provide amazing solutions..." (18px, Regular, #666)
```

## 🚀 **Updated Extraction Process**

### **Step 1: Create Your Frame**
1. Create a single frame in Figma
2. Use Auto Layout for responsive behavior
3. Add text, rectangles, and basic elements
4. Name elements clearly (e.g., "CTA Button", "Header")

### **Step 2: Select & Extract**
1. **Select the frame** you want to extract (click once on the frame)
2. Open **Figma2Web plugin**
3. Enter your **project ID**
4. Click **"Extract Design"**
5. Plugin will extract ONLY the selected frame

### **Step 3: Upload & Preview**
1. Click **"Upload to Backend"**
2. Go to your web app project page
3. See your single frame rendered as a complete webpage

## ✅ **Benefits of Single Frame Extraction**

### **✅ Focused**
- Extract exactly what you need
- No complex multi-page navigation
- Clean, simple output

### **✅ Faster**
- Quicker extraction process
- Smaller file sizes
- Faster preview loading

### **✅ Practical**
- Perfect for landing pages
- Great for component testing
- Ideal for client presentations

### **✅ Flexible**
- Extract different frames for different projects
- Test variations easily
- Iterate quickly

## 🎨 **Frame Design Tips**

### **Auto Layout Best Practices**
- Use **Vertical Auto Layout** for main frame
- Use **Horizontal Auto Layout** for headers/navigation
- Set proper **gaps** and **padding**
- Use **Fill** for responsive width
- Use **Hug** for content-sized elements

### **Naming Conventions**
- Name frames clearly: "Header", "Hero", "Content"
- Use descriptive names: "CTA Button", "Main Title"
- Include interaction hints: "Contact Button", "About Link"

### **Supported Elements**
- ✅ **Frames** with Auto Layout
- ✅ **Text** with styling
- ✅ **Rectangles** with fills/borders
- ✅ **Images** (exported as PNG)
- ✅ **Basic interactions** (buttons, links)

## 🔄 **Workflow Comparison**

### **Old: Full File Extraction**
```
Figma File (Multiple Pages)
├── Page 1: Home
│   ├── Frame 1: Homepage
│   └── Frame 2: Mobile Version
├── Page 2: About
│   └── Frame 1: About Page
└── Page 3: Contact
    └── Frame 1: Contact Form

↓ Extract Everything ↓

Multi-page website with navigation
```

### **New: Single Frame Extraction**
```
Figma File
├── Frame: "Landing Page" ← SELECT THIS
├── Frame: "About Section"
└── Frame: "Contact Form"

↓ Extract Selected Frame ↓

Single-page website focused on selected frame
```

## 🎯 **Example Test Frame**

Create this simple frame to test:

**Frame Name**: "Test Landing"
- **Header**: Logo + Navigation (3 links)
- **Hero**: Large title + subtitle + CTA button
- **Content**: Section title + paragraph text
- **Footer**: Simple text

This will create a complete, functional single-page website that you can preview, publish, and export as a Next.js project.

## 🚀 **Next Steps**

1. ✅ Create a test frame in Figma
2. ✅ Select the frame (important!)
3. ✅ Use updated plugin to extract
4. ✅ See focused single-page result
5. ✅ Iterate and improve your frame design

This approach is much more practical for real-world design-to-web workflows!