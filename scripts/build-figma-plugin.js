// Build script for Figma plugin
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🔨 Building Figma2Web plugin...');

// Clean dist folder
const distPath = path.join(__dirname, '../apps/figma-plugin/dist');
if (fs.existsSync(distPath)) {
  fs.rmSync(distPath, { recursive: true });
}

// Build with Vite
console.log('📦 Running Vite build...');
execSync('npm run build --workspace=apps/figma-plugin', { stdio: 'inherit' });

// Create ui.html
console.log('📄 Creating ui.html...');
const htmlContent = `<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Figma2Web Plugin</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
    </style>
</head>
<body>
    <div id="react-page"></div>
    <script src="./ui.js"></script>
</body>
</html>`;

fs.writeFileSync(path.join(distPath, 'ui.html'), htmlContent);

// Create manifest.json
console.log('📋 Creating manifest.json...');
const manifest = {
  "name": "Figma2Web",
  "id": "figma2web",
  "api": "1.0.0",
  "main": "code.js",
  "ui": "ui.html",
  "capabilities": [],
  "enableProposedApi": false,
  "editorType": ["figma"],
  "networkAccess": {
    "allowedDomains": ["*"],
    "reasoning": "This plugin needs to upload extracted Figma design data to the Figma2Web backend server for processing and conversion to web projects."
  }
};

fs.writeFileSync(path.join(distPath, 'manifest.json'), JSON.stringify(manifest, null, 2));

console.log('✅ Plugin build complete!');
console.log('📁 Files created:');
console.log('  - code.js (main plugin logic)');
console.log('  - ui.js (React UI components)');
console.log('  - ui.html (UI container)');
console.log('  - manifest.json (plugin configuration)');
console.log('');
console.log('🎯 Install in Figma:');
console.log(`   ${path.resolve(distPath, 'manifest.json')}`);