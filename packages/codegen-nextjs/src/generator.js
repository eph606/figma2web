"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NextJSGenerator = void 0;
const jszip_1 = __importDefault(require("jszip"));
class NextJSGenerator {
    constructor(snapshot) {
        this.files = [];
        this.snapshot = snapshot;
    }
    async generate() {
        this.files = [];
        // Generate package.json
        this.generatePackageJson();
        // Generate Next.js config
        this.generateNextConfig();
        // Generate TypeScript config
        this.generateTsConfig();
        // Generate Tailwind config
        this.generateTailwindConfig();
        // Generate layout and pages
        this.generateLayout();
        this.generatePages();
        // Generate components
        this.generateComponents();
        // Generate data file
        this.generateDataFile();
        // Generate README
        this.generateReadme();
        return this.files;
    }
    async generateZip() {
        const files = await this.generate();
        const zip = new jszip_1.default();
        files.forEach(file => {
            zip.file(file.path, file.content);
        });
        return zip.generateAsync({ type: 'nodebuffer' });
    }
    addFile(path, content) {
        this.files.push({ path, content });
    }
    generatePackageJson() {
        const packageJson = {
            name: `figma2web-${this.snapshot.name.toLowerCase().replace(/\s+/g, '-')}`,
            version: "0.1.0",
            private: true,
            scripts: {
                dev: "next dev",
                build: "next build",
                start: "next start",
                lint: "next lint"
            },
            dependencies: {
                next: "14.0.0",
                react: "^18",
                "react-dom": "^18",
                tailwindcss: "^3.3.0",
                autoprefixer: "^10.0.1",
                postcss: "^8"
            },
            devDependencies: {
                typescript: "^5",
                "@types/node": "^20",
                "@types/react": "^18",
                "@types/react-dom": "^18",
                eslint: "^8",
                "eslint-config-next": "14.0.0"
            }
        };
        this.addFile('package.json', JSON.stringify(packageJson, null, 2));
    }
    generateNextConfig() {
        const config = `/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
}

module.exports = nextConfig`;
        this.addFile('next.config.js', config);
    }
    generateTsConfig() {
        const tsConfig = {
            compilerOptions: {
                target: "es5",
                lib: ["dom", "dom.iterable", "es6"],
                allowJs: true,
                skipLibCheck: true,
                strict: true,
                forceConsistentCasingInFileNames: true,
                noEmit: true,
                esModuleInterop: true,
                module: "esnext",
                moduleResolution: "node",
                resolveJsonModule: true,
                isolatedModules: true,
                jsx: "preserve",
                incremental: true,
                plugins: [{ name: "next" }],
                baseUrl: ".",
                paths: {
                    "@/*": ["./src/*"]
                }
            },
            include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
            exclude: ["node_modules"]
        };
        this.addFile('tsconfig.json', JSON.stringify(tsConfig, null, 2));
    }
    generateTailwindConfig() {
        const config = `/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}`;
        this.addFile('tailwind.config.js', config);
        const postcssConfig = `module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`;
        this.addFile('postcss.config.js', postcssConfig);
    }
    generateLayout() {
        const layout = `import './globals.css'
import { Inter } from 'next/font/google'
import { OverlayProvider } from '@/components/OverlayProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: '${this.snapshot.name}',
  description: 'Generated from Figma design',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <OverlayProvider>
          {children}
        </OverlayProvider>
      </body>
    </html>
  )
}`;
        this.addFile('src/app/layout.tsx', layout);
        const globals = `@tailwind base;
@tailwind components;
@tailwind utilities;

.figma2web-node {
  box-sizing: border-box;
}

.figma2web-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}`;
        this.addFile('src/app/globals.css', globals);
    }
    generatePages() {
        // Generate home page
        const homePage = this.snapshot.pages.find(p => p.route === '/' || p.route === '/home') || this.snapshot.pages[0];
        if (homePage) {
            const pageContent = `import { RenderNode } from '@/components/RenderNode'
import { getProjectData } from '@/lib/data'

export default function HomePage() {
  const data = getProjectData()
  const rootNodeId = data.rootNodesByPage['${homePage.id}']
  
  return (
    <main className="min-h-screen">
      <RenderNode nodeId={rootNodeId} />
    </main>
  )
}`;
            this.addFile('src/app/page.tsx', pageContent);
        }
        // Generate dynamic route for other pages
        const dynamicRoute = `import { RenderNode } from '@/components/RenderNode'
import { getProjectData } from '@/lib/data'
import { notFound } from 'next/navigation'

interface PageProps {
  params: {
    slug: string[]
  }
}

export default function DynamicPage({ params }: PageProps) {
  const data = getProjectData()
  const route = '/' + (params.slug?.join('/') || '')
  
  const page = data.pages.find(p => p.route === route)
  if (!page) {
    notFound()
  }
  
  const rootNodeId = data.rootNodesByPage[page.id]
  
  return (
    <main className="min-h-screen">
      <RenderNode nodeId={rootNodeId} />
    </main>
  )
}

export function generateStaticParams() {
  const data = getProjectData()
  
  return data.pages
    .filter(page => page.route !== '/')
    .map(page => ({
      slug: page.route.split('/').filter(Boolean)
    }))
}`;
        this.addFile('src/app/[...slug]/page.tsx', dynamicRoute);
    }
    generateComponents() {
        // Generate main RenderNode component
        const renderNode = `'use client'

import { useProjectData } from '@/lib/data'
import { useOverlay } from './OverlayProvider'
import { useRouter } from 'next/navigation'

interface RenderNodeProps {
  nodeId: string
}

export function RenderNode({ nodeId }: RenderNodeProps) {
  const data = useProjectData()
  const { openOverlay, closeOverlay } = useOverlay()
  const router = useRouter()
  
  const node = data.nodes[nodeId]
  if (!node) return null

  const handleInteraction = (interaction: any) => {
    switch (interaction.action.type) {
      case 'navigate':
        router.push(interaction.action.toRoute)
        break
      case 'openOverlay':
        openOverlay(interaction.action.overlayNodeId)
        break
      case 'closeOverlay':
        closeOverlay()
        break
      case 'scrollTo':
        const element = document.getElementById(interaction.action.targetNodeId)
        element?.scrollIntoView({ behavior: 'smooth' })
        break
    }
  }

  const interactions = data.interactions.filter(i => i.sourceNodeId === nodeId)
  const clickInteraction = interactions.find(i => i.trigger === 'onClick')

  const style = {
    ...node.computedLayout?.flexProps,
    ...node.inlineStyles
  }

  const className = \`figma2web-node \${node.cssClasses?.join(' ') || ''}\`

  const commonProps = {
    id: nodeId,
    className,
    style,
    onClick: clickInteraction ? () => handleInteraction(clickInteraction) : undefined
  }

  switch (node.type) {
    case 'Frame':
    case 'Group':
      return (
        <div {...commonProps}>
          {node.children.map(childId => (
            <RenderNode key={childId} nodeId={childId} />
          ))}
        </div>
      )
    
    case 'Text':
      return (
        <div {...commonProps}>
          {node.content?.text || ''}
        </div>
      )
    
    case 'Image':
      const asset = node.content?.image ? data.assets[node.content.image] : null
      return (
        <div {...commonProps}>
          {asset && (
            <img 
              src={asset.url} 
              alt={node.name}
              width={asset.width}
              height={asset.height}
            />
          )}
        </div>
      )
    
    case 'Rect':
      return <div {...commonProps} />
    
    default:
      return (
        <div {...commonProps}>
          {node.children.map(childId => (
            <RenderNode key={childId} nodeId={childId} />
          ))}
        </div>
      )
  }
}`;
        this.addFile('src/components/RenderNode.tsx', renderNode);
        // Generate OverlayProvider
        const overlayProvider = `'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { RenderNode } from './RenderNode'

interface OverlayContextType {
  overlayNodeId: string | null
  openOverlay: (nodeId: string) => void
  closeOverlay: () => void
}

const OverlayContext = createContext<OverlayContextType | null>(null)

export function OverlayProvider({ children }: { children: ReactNode }) {
  const [overlayNodeId, setOverlayNodeId] = useState<string | null>(null)

  const openOverlay = (nodeId: string) => setOverlayNodeId(nodeId)
  const closeOverlay = () => setOverlayNodeId(null)

  return (
    <OverlayContext.Provider value={{ overlayNodeId, openOverlay, closeOverlay }}>
      {children}
      {overlayNodeId && (
        <div className="figma2web-overlay" onClick={closeOverlay}>
          <div onClick={e => e.stopPropagation()}>
            <RenderNode nodeId={overlayNodeId} />
          </div>
        </div>
      )}
    </OverlayContext.Provider>
  )
}

export function useOverlay() {
  const context = useContext(OverlayContext)
  if (!context) {
    throw new Error('useOverlay must be used within OverlayProvider')
  }
  return context
}`;
        this.addFile('src/components/OverlayProvider.tsx', overlayProvider);
    }
    generateDataFile() {
        const dataLib = `'use client'

import { useState, useEffect } from 'react'
import projectData from './project-data.json'

export function getProjectData() {
  return projectData
}

export function useProjectData() {
  const [data, setData] = useState(projectData)
  
  useEffect(() => {
    setData(projectData)
  }, [])
  
  return data
}`;
        this.addFile('src/lib/data.ts', dataLib);
        this.addFile('src/lib/project-data.json', JSON.stringify(this.snapshot, null, 2));
    }
    generateReadme() {
        const readme = `# ${this.snapshot.name}

This is a Next.js project generated from Figma design using Figma2Web.

## Getting Started

First, install the dependencies:

\`\`\`bash
npm install
# or
yarn install
# or
pnpm install
\`\`\`

Then, run the development server:

\`\`\`bash
npm run dev
# or
yarn dev
# or
pnpm dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- \`src/app/\` - Next.js App Router pages
- \`src/components/\` - React components for rendering Figma nodes
- \`src/lib/\` - Data and utilities
- \`src/lib/project-data.json\` - The compiled Figma design data

## Features

- Responsive design based on Figma Auto Layout
- Interactive prototyping (navigation, overlays)
- Optimized for performance
- TypeScript support

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
`;
        this.addFile('README.md', readme);
    }
}
exports.NextJSGenerator = NextJSGenerator;
