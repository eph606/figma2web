# Sample Figma File for Testing Figma2Web

## 🎨 File Setup Instructions

### Create New Figma File
1. Open Figma
2. Create new file: **"Figma2Web Test"**
3. Follow the structure below exactly

## 📄 Page 1: "Home"

### Main Frame: "Homepage"
- **Size**: 1200 × 800px
- **Auto Layout**: Vertical
- **Gap**: 0px
- **Padding**: 0px all sides
- **Fill**: #ffffff (white)

#### Child 1: "Header"
- **Auto Layout**: Horizontal
- **Gap**: 24px
- **Padding**: 20px all sides
- **Fill**: #f8fafc (light gray)
- **Border**: 1px solid #e2e8f0

##### Header Children:
1. **Text: "MyBrand"**
   - Font: 24px, Bold
   - Color: #1e293b
   - Auto Layout: Hug contents

2. **Frame: "Navigation"**
   - Auto Layout: Horizontal
   - Gap: 32px
   - Padding: 0px
   
   ###### Navigation Children:
   - **Text: "Home"** (16px, Medium, #475569)
   - **Text: "About"** (16px, Medium, #475569) 
   - **Text: "Contact"** (16px, Medium, #475569)

#### Child 2: "Hero"
- **Auto Layout**: Vertical
- **Gap**: 24px
- **Padding**: 80px all sides
- **Fill**: #0f172a (dark blue)
- **Height**: 400px
- **Width**: Fill container

##### Hero Children:
1. **Text: "Transform Your Ideas"**
   - Font: 48px, Extra Bold
   - Color: #ffffff
   - Text align: Center
   - Auto Layout: Hug contents

2. **Text: "From concept to reality with our amazing platform"**
   - Font: 20px, Regular
   - Color: #94a3b8
   - Text align: Center
   - Line height: 1.6
   - Width: 600px (fixed)

#### Child 3: "CTA Section"
- **Auto Layout**: Horizontal
- **Gap**: 0px
- **Padding**: 16px horizontal, 16px vertical
- **Fill**: #3b82f6 (blue)
- **Corner radius**: 8px
- **Width**: Hug contents

##### CTA Children:
1. **Text: "Get Started Now"**
   - Font: 16px, Semi Bold
   - Color: #ffffff

## 📄 Page 2: "About"

### Main Frame: "About Page"
- **Size**: 1200 × 600px
- **Auto Layout**: Vertical
- **Gap**: 40px
- **Padding**: 40px all sides
- **Fill**: #ffffff

#### Child 1: "About Header"
- **Text: "About Our Platform"**
- Font: 36px, Bold
- Color: #1e293b
- Text align: Center
- Auto Layout: Hug contents

#### Child 2: "About Content"
- **Auto Layout**: Vertical
- **Gap**: 24px
- **Width**: Fill container

##### Content Children:
1. **Text: "Our Story"**
   - Font: 24px, Semi Bold
   - Color: #374151

2. **Text: "We believe in making design accessible to everyone. Our platform bridges the gap between designers and developers, enabling seamless collaboration and faster time to market."**
   - Font: 18px, Regular
   - Color: #6b7280
   - Line height: 1.7
   - Width: Fill container

3. **Frame: "Features"**
   - Auto Layout: Horizontal
   - Gap: 32px
   - Width: Fill container
   
   ###### Features Children:
   - **Frame: "Feature 1"** (Auto Layout: Vertical, Gap: 12px)
     - Text: "🚀 Fast" (24px)
     - Text: "Lightning quick exports" (16px, #6b7280)
   
   - **Frame: "Feature 2"** (Auto Layout: Vertical, Gap: 12px)
     - Text: "🎨 Beautiful" (24px)
     - Text: "Pixel-perfect designs" (16px, #6b7280)
   
   - **Frame: "Feature 3"** (Auto Layout: Vertical, Gap: 12px)
     - Text: "⚡ Powerful" (24px)
     - Text: "Advanced interactions" (16px, #6b7280)

## 🔗 Prototype Interactions

### Add these prototype connections:

1. **"About" navigation text** → Navigate to "About Page"
   - Trigger: On Click
   - Action: Navigate to → About Page frame

2. **"Home" navigation text** → Navigate to "Homepage"
   - Trigger: On Click
   - Action: Navigate to → Homepage frame

3. **"Get Started Now" button** → Navigate to "About Page"
   - Trigger: On Click
   - Action: Navigate to → About Page frame

## 🎯 Auto Layout Settings Summary

### Critical Auto Layout Configurations:
- **Homepage**: Vertical, 0px gap, Fill width
- **Header**: Horizontal, 24px gap, Fill width, 20px padding
- **Navigation**: Horizontal, 32px gap, Hug contents
- **Hero**: Vertical, 24px gap, Fill width, 80px padding
- **CTA**: Horizontal, 0px gap, Hug contents, 16px padding
- **About Page**: Vertical, 40px gap, Fill width, 40px padding
- **Features**: Horizontal, 32px gap, Fill width

## ✅ Validation Checklist

Before extracting with the plugin, verify:

- [ ] All frames use Auto Layout
- [ ] Text has proper font sizes and colors
- [ ] Backgrounds and fills are applied
- [ ] Padding and spacing look correct
- [ ] Prototype connections are created
- [ ] Frame names match the structure above
- [ ] Pages are named "Home" and "About"

## 🎨 Color Palette Used

- **White**: #ffffff
- **Light Gray**: #f8fafc
- **Border Gray**: #e2e8f0
- **Dark Blue**: #0f172a
- **Blue**: #3b82f6
- **Dark Text**: #1e293b
- **Medium Text**: #475569
- **Light Text**: #94a3b8
- **Body Text**: #6b7280
- **Accent Text**: #374151

## 📐 Typography Scale

- **Hero Title**: 48px, Extra Bold
- **Page Title**: 36px, Bold
- **Section Title**: 24px, Semi Bold
- **Logo**: 24px, Bold
- **Body Large**: 20px, Regular
- **Body**: 18px, Regular
- **Navigation**: 16px, Medium
- **Button**: 16px, Semi Bold

This structure will give you a comprehensive test case that covers all the supported Figma2Web features!