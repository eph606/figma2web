import Link from 'next/link';
import { ProjectList } from '@/components/ProjectList';

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Your Projects
        </h1>
        <p className="text-gray-600 mb-6">
          Import Figma designs, preview them, and export as Next.js projects.
        </p>
        
        <Link
          href="/projects/new"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Create New Project
        </Link>
      </div>

      <ProjectList />
    </div>
  );
}