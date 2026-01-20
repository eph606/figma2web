// Script to seed demo data for local development
const fs = require('fs');
const path = require('path');

async function seedDemo() {
  console.log('🌱 Seeding demo data...');
  
  // Create storage directories
  const storageDir = './apps/backend/storage';
  const dirs = ['snapshots', 'compiled', 'published', 'exports', 'assets'];
  
  for (const dir of dirs) {
    const fullPath = path.join(storageDir, dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
    }
  }
  
  // Copy mock snapshot to demo project
  const mockSnapshot = fs.readFileSync('./examples/mock-snapshot.json', 'utf-8');
  const snapshotPath = path.join(storageDir, 'snapshots', 'demo-project-1.json');
  fs.writeFileSync(snapshotPath, mockSnapshot);
  
  console.log('✅ Demo data seeded successfully!');
  console.log('   - Demo project ID: demo-project-1');
  console.log('   - Start the backend and web app to test');
}

seedDemo().catch(console.error);