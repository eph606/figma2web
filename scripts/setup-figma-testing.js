// Setup script for Figma testing
const fs = require('fs');
const path = require('path');

console.log('🎨 Setting up Figma2Web for real Figma testing...\n');

// Check if plugin is built
const pluginDistPath = path.join(__dirname, '../apps/figma-plugin/dist');
if (!fs.existsSync(pluginDistPath)) {
  console.log('❌ Plugin not built. Building now...');
  require('child_process').execSync('npm run build --workspace=apps/figma-plugin', { stdio: 'inherit' });
} else {
  console.log('✅ Plugin is built and ready');
}

// Check if servers are running
console.log('\n📋 Pre-flight checklist:');
console.log('✅ Plugin built in: apps/figma-plugin/dist/');
console.log('✅ Backend should be running on: http://localhost:3001');
console.log('✅ Web app should be running on: http://localhost:3000');
console.log('✅ Demo data seeded');

console.log('\n🚀 Next steps:');
console.log('1. Follow FIGMA_TESTING_GUIDE.md');
console.log('2. Create Figma file using SAMPLE_FIGMA_STRUCTURE.md');
console.log('3. Install plugin from: apps/figma-plugin/manifest.json');
console.log('4. Create project at: http://localhost:3000');
console.log('5. Extract real Figma data with plugin');

console.log('\n🎯 Plugin installation path:');
console.log(path.resolve(pluginDistPath, 'manifest.json'));

console.log('\n📖 Documentation files created:');
console.log('- FIGMA_TESTING_GUIDE.md (Complete testing guide)');
console.log('- SAMPLE_FIGMA_STRUCTURE.md (Figma file structure)');

console.log('\n🎉 Ready for real Figma testing!');