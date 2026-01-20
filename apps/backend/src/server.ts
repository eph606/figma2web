import Fastify from 'fastify';
import cors from '@fastify/cors';
import multipart from '@fastify/multipart';
import staticFiles from '@fastify/static';
import { ProjectSnapshot, Project, Compiler } from '@figma2web/core';
import { NextJSGenerator } from '@figma2web/codegen-nextjs';
import { DatabaseService } from './services/database';
import { StorageService } from './services/storage';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';

const fastify = Fastify({ logger: true });

// Register plugins
fastify.register(cors, {
  origin: (origin, callback) => {
    // Allow requests from Figma plugin environment and localhost
    const allowedOrigins = [
      'https://www.figma.com',
      'https://figma.com', 
      'http://localhost:3000',
      'http://127.0.0.1:3000',
      null // For plugin environments that don't send origin
    ];
    
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(null, true); // Allow all for development
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
});

fastify.register(multipart);

// Services
const db = new DatabaseService();
const storage = new StorageService();
const compiler = new Compiler();

// Initialize services
async function initializeServices() {
  await db.initialize();
  await storage.initialize();
}

// Routes

// Health check
fastify.get('/health', async () => {
  return { status: 'ok', timestamp: new Date().toISOString() };
});

// Test endpoint for plugin connectivity
fastify.post('/api/test', async (request, reply) => {
  console.log('Test endpoint hit from:', request.headers.origin);
  console.log('Request body:', request.body);
  return { success: true, message: 'Plugin can connect to backend!' };
});

// Auth (simplified for MVP)
fastify.post('/api/auth/login', async (request, reply) => {
  // Mock authentication - in production, implement proper auth
  const token = 'mock-token-' + Date.now();
  return { token, user: { id: '1', name: 'Demo User' } };
});

// Create project
fastify.post<{
  Body: { name: string }
}>('/api/projects', async (request, reply) => {
  const { name } = request.body;
  
  const project: Project = {
    id: uuidv4(),
    name,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  await db.createProject(project);
  return project;
});

// Get projects
fastify.get('/api/projects', async () => {
  return await db.getProjects();
});

// Get project
fastify.get<{
  Params: { id: string }
}>('/api/projects/:id', async (request, reply) => {
  const project = await db.getProject(request.params.id);
  if (!project) {
    reply.code(404);
    return { error: 'Project not found' };
  }
  return project;
});

// Import design data
fastify.post<{
  Params: { id: string }
  Body: ProjectSnapshot
}>('/api/projects/:id/import', async (request, reply) => {
  const projectId = request.params.id;
  const snapshot = request.body;

  try {
    // Validate project exists
    const project = await db.getProject(projectId);
    if (!project) {
      reply.code(404);
      return { error: 'Project not found' };
    }

    // Compile the snapshot
    const compiled = compiler.compile(snapshot);
    
    // Store snapshot and compiled version
    await storage.storeSnapshot(projectId, snapshot);
    await storage.storeCompiledSnapshot(projectId, compiled);

    // Update project
    await db.updateProject(projectId, {
      updatedAt: new Date().toISOString()
    });

    return { 
      success: true, 
      warnings: compiled.warnings,
      stats: {
        pages: snapshot.pages.length,
        nodes: Object.keys(snapshot.nodes).length,
        assets: Object.keys(snapshot.assets).length,
        interactions: snapshot.interactions.length
      }
    };
  } catch (error) {
    fastify.log.error(error);
    reply.code(500);
    return { error: 'Failed to import design' };
  }
});

// Get latest snapshot
fastify.get<{
  Params: { id: string }
}>('/api/projects/:id/snapshot/latest', async (request, reply) => {
  try {
    const snapshot = await storage.getLatestSnapshot(request.params.id);
    if (!snapshot) {
      reply.code(404);
      return { error: 'No snapshot found' };
    }
    return snapshot;
  } catch (error) {
    fastify.log.error(error);
    reply.code(500);
    return { error: 'Failed to get snapshot' };
  }
});

// Publish project
fastify.post<{
  Params: { id: string }
}>('/api/projects/:id/publish', async (request, reply) => {
  const projectId = request.params.id;

  try {
    const project = await db.getProject(projectId);
    if (!project) {
      reply.code(404);
      return { error: 'Project not found' };
    }

    const publishedSlug = `${project.slug}-${Date.now()}`;
    
    // Create immutable published version
    const snapshot = await storage.getLatestSnapshot(projectId);
    if (!snapshot) {
      reply.code(400);
      return { error: 'No snapshot to publish' };
    }

    await storage.storePublishedSnapshot(publishedSlug, snapshot);

    // Update project with published info
    await db.updateProject(projectId, {
      publishedAt: new Date().toISOString(),
      publishedSlug,
      updatedAt: new Date().toISOString()
    });

    return { 
      success: true, 
      publishedUrl: `/p/${publishedSlug}`,
      publishedSlug 
    };
  } catch (error) {
    fastify.log.error(error);
    reply.code(500);
    return { error: 'Failed to publish project' };
  }
});

// Export Next.js project
fastify.post<{
  Params: { id: string }
}>('/api/projects/:id/export/nextjs', async (request, reply) => {
  try {
    const snapshot = await storage.getLatestSnapshot(request.params.id);
    if (!snapshot) {
      reply.code(404);
      return { error: 'No snapshot found' };
    }

    const generator = new NextJSGenerator(snapshot);
    const zipBuffer = await generator.generateZip();
    
    // Store the zip for download
    const exportId = uuidv4();
    await storage.storeExport(exportId, zipBuffer);

    return { 
      success: true, 
      exportId,
      downloadUrl: `/api/projects/${request.params.id}/export/nextjs/download?exportId=${exportId}`
    };
  } catch (error) {
    fastify.log.error(error);
    reply.code(500);
    return { error: 'Failed to generate export' };
  }
});

// Download Next.js export
fastify.get<{
  Params: { id: string }
  Querystring: { exportId: string }
}>('/api/projects/:id/export/nextjs/download', async (request, reply) => {
  try {
    const { exportId } = request.query;
    const zipBuffer = await storage.getExport(exportId);
    
    if (!zipBuffer) {
      reply.code(404);
      return { error: 'Export not found' };
    }

    const project = await db.getProject(request.params.id);
    const filename = `${project?.name || 'project'}-nextjs.zip`;

    reply
      .header('Content-Type', 'application/zip')
      .header('Content-Disposition', `attachment; filename="${filename}"`)
      .send(zipBuffer);
  } catch (error) {
    fastify.log.error(error);
    reply.code(500);
    return { error: 'Failed to download export' };
  }
});

// Preview route (runtime renderer)
fastify.get<{
  Params: { projectId: string }
}>('/preview/:projectId', async (request, reply) => {
  try {
    const snapshot = await storage.getLatestSnapshot(request.params.projectId);
    if (!snapshot) {
      reply.code(404);
      return '<h1>Project not found</h1>';
    }

    // Generate runtime HTML
    const html = generateRuntimeHTML(snapshot, '');
    reply.type('text/html').send(html);
  } catch (error) {
    fastify.log.error(error);
    reply.code(500);
    return '<h1>Error loading preview</h1>';
  }
});

fastify.get<{
  Params: { projectId: string; '*': string }
}>('/preview/:projectId/*', async (request, reply) => {
  try {
    const snapshot = await storage.getLatestSnapshot(request.params.projectId);
    if (!snapshot) {
      reply.code(404);
      return '<h1>Project not found</h1>';
    }

    // Generate runtime HTML
    const html = generateRuntimeHTML(snapshot, request.params['*'] || '');
    reply.type('text/html').send(html);
  } catch (error) {
    fastify.log.error(error);
    reply.code(500);
    return '<h1>Error loading preview</h1>';
  }
});

// Published site route
fastify.get<{
  Params: { slug: string }
}>('/p/:slug', async (request, reply) => {
  try {
    const snapshot = await storage.getPublishedSnapshot(request.params.slug);
    if (!snapshot) {
      reply.code(404);
      return '<h1>Site not found</h1>';
    }

    const html = generateRuntimeHTML(snapshot, '');
    reply.type('text/html').send(html);
  } catch (error) {
    fastify.log.error(error);
    reply.code(500);
    return '<h1>Error loading site</h1>';
  }
});

fastify.get<{
  Params: { slug: string; '*': string }
}>('/p/:slug/*', async (request, reply) => {
  try {
    const snapshot = await storage.getPublishedSnapshot(request.params.slug);
    if (!snapshot) {
      reply.code(404);
      return '<h1>Site not found</h1>';
    }

    const html = generateRuntimeHTML(snapshot, request.params['*'] || '');
    reply.type('text/html').send(html);
  } catch (error) {
    fastify.log.error(error);
    reply.code(500);
    return '<h1>Error loading site</h1>';
  }
});

function generateRuntimeHTML(snapshot: ProjectSnapshot, route: string): string {
  // Compile the snapshot to get computed layout properties
  const compiled = compiler.compile(snapshot);
  
  const currentRoute = route ? `/${route}` : '/';
  const page = snapshot.pages.find(p => p.route === currentRoute) || snapshot.pages[0];
  
  if (!page) {
    return '<h1>Page not found</h1>';
  }

  const rootNodeId = snapshot.rootNodesByPage[page.id];
  const rootNode = compiled.nodes[rootNodeId];

  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${snapshot.name} - ${page.name}</title>
    <style>
        * { 
          box-sizing: border-box; 
          margin: 0; 
          padding: 0; 
        }
        
        body { 
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          line-height: 1.5;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          background: #ffffff;
        }
        
        .figma2web-node { 
          box-sizing: border-box;
        }
        
        .frame-container {
          display: flex;
          position: relative;
        }
        
        .group-container {
          display: flex;
          position: relative;
        }
        
        .text-node {
          display: block;
          white-space: pre-wrap;
          word-wrap: break-word;
          overflow-wrap: break-word;
        }
        
        .image-container {
          display: block;
          overflow: hidden;
        }
        
        .image-container img {
          display: block;
          max-width: 100%;
          height: auto;
        }
        
        .rect-element {
          display: block;
        }
        
        .interactive {
          cursor: pointer;
          transition: opacity 0.2s ease;
        }
        
        .interactive:hover {
          opacity: 0.8;
        }
        
        /* Fix common layout issues */
        .node-frame[style*="position: absolute"] {
          position: absolute !important;
        }
        
        .node-frame[style*="display: flex"] {
          display: flex !important;
        }
        
        /* Responsive helpers */
        @media (max-width: 768px) {
          .figma2web-node {
            max-width: 100% !important;
          }
          
          .frame-container[style*="flex-direction: row"] {
            flex-direction: column !important;
          }
        }
        
        /* CSS Variables */
        :root {
          ${Object.entries(compiled.cssVariables).map(([key, value]) => `${key}: ${value};`).join('\n          ')}
        }
        
        /* Debug helpers (remove in production) */
        .figma2web-node[data-node-type="Frame"] {
          border: 1px dashed rgba(0, 100, 200, 0.2);
        }
        
        .figma2web-node[data-node-type="Text"] {
          border: 1px dashed rgba(0, 200, 100, 0.2);
        }
    </style>
</head>
<body>
    <div id="root" style="width: 100%; min-height: 100vh;">
        ${renderNodeToHTML(rootNode, compiled)}
    </div>
    <script>
        // Enhanced interaction handling
        document.addEventListener('click', function(e) {
            const nodeId = e.target.closest('[data-node-id]')?.dataset.nodeId;
            if (nodeId) {
                const interactions = ${JSON.stringify(snapshot.interactions)};
                const interaction = interactions.find(i => i.sourceNodeId === nodeId && i.trigger === 'onClick');
                if (interaction) {
                  e.preventDefault();
                  switch(interaction.action.type) {
                    case 'navigate':
                      if (interaction.action.toRoute !== window.location.pathname) {
                        window.location.href = interaction.action.toRoute;
                      }
                      break;
                    case 'openOverlay':
                      console.log('Open overlay:', interaction.action.overlayNodeId);
                      break;
                    case 'closeOverlay':
                      console.log('Close overlay');
                      break;
                    case 'scrollTo':
                      const target = document.getElementById(interaction.action.targetNodeId);
                      if (target) {
                        target.scrollIntoView({ behavior: 'smooth' });
                      }
                      break;
                  }
                }
            }
        });
        
        // Debug: Log layout issues
        document.querySelectorAll('.figma2web-node').forEach(el => {
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) {
            console.warn('Zero-size element:', el.dataset.nodeName, el);
          }
        });
        
        console.log('Figma2Web runtime loaded. Nodes:', document.querySelectorAll('.figma2web-node').length);
    </script>
</body>
</html>`;
}

function renderNodeToHTML(node: any, compiled: any): string {
  if (!node) return '';

  // Get computed styles
  const layoutStyles = Object.entries(node.computedLayout?.flexProps || {})
    .map(([key, value]) => `${key.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${value}`)
    .join('; ');
    
  const inlineStyles = Object.entries(node.inlineStyles || {})
    .map(([key, value]) => `${key.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${value}`)
    .join('; ');
    
  const allStyles = [layoutStyles, inlineStyles].filter(Boolean).join('; ');

  // Better HTML structure based on node type and content
  let tag = 'div';
  let content = '';
  let attributes = '';
  let cssClasses = ['figma2web-node', `node-${node.type.toLowerCase()}`];
  
  switch (node.type) {
    case 'Text':
      // Use appropriate text container
      tag = node.children.length > 0 ? 'div' : 'span';
      content = (node.content?.text || '')
        .replace(/\n/g, '<br>')
        .replace(/\s{2,}/g, ' '); // Normalize whitespace
      cssClasses.push('text-node');
      break;
      
    case 'Image':
      const asset = node.content?.image ? compiled.original.assets[node.content.image] : null;
      if (asset) {
        content = `<img src="${asset.url}" alt="${node.name}" style="width: 100%; height: 100%; object-fit: cover; display: block;" />`;
        cssClasses.push('image-container');
      }
      break;
      
    case 'Frame':
      cssClasses.push('frame-container');
      // Frames are containers - no special content
      break;
      
    case 'Group':
      cssClasses.push('group-container');
      break;
      
    case 'Rect':
      cssClasses.push('rect-element');
      // Rectangles are visual elements
      break;
  }
  
  // Add interaction classes
  const hasInteraction = compiled.original.interactions.some((i: any) => i.sourceNodeId === node.id);
  if (hasInteraction) {
    cssClasses.push('interactive');
  }
  
  // Render children
  const childrenHTML = node.children
    .map((childId: string) => renderNodeToHTML(compiled.nodes[childId], compiled))
    .join('');

  // Build final HTML
  const classString = cssClasses.join(' ');
  
  return `<${tag} 
    class="${classString}" 
    data-node-id="${node.id}"
    data-node-name="${node.name}"
    data-node-type="${node.type}"
    style="${allStyles}"
    ${attributes}
  >${content}${childrenHTML}</${tag}>`;
}

// Start server
const start = async () => {
  try {
    await initializeServices();
    await fastify.listen({ port: 3001, host: '0.0.0.0' });
    console.log('🚀 Figma2Web Backend running on http://localhost:3001');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();