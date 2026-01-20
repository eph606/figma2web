'use client';

import { useState, useEffect } from 'react';
import { Project, ProjectSnapshot } from '@figma2web/core';

interface ProjectViewProps {
  projectId: string;
}

export function ProjectView({ projectId }: ProjectViewProps) {
  const [project, setProject] = useState<Project | null>(null);
  const [snapshot, setSnapshot] = useState<ProjectSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [isPublishing, setIsPublishing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [publishedUrl, setPublishedUrl] = useState<string | null>(null);

  useEffect(() => {
    fetchProject();
    fetchSnapshot();
  }, [projectId]);

  const fetchProject = async () => {
    try {
      const response = await fetch(`/api/projects/${projectId}`);
      if (response.ok) {
        const data = await response.json();
        setProject(data);
        if (data.publishedSlug) {
          setPublishedUrl(`/p/${data.publishedSlug}`);
        }
      }
    } catch (error) {
      console.error('Failed to fetch project:', error);
    }
  };

  const fetchSnapshot = async () => {
    try {
      const response = await fetch(`/api/projects/${projectId}/snapshot/latest`);
      if (response.ok) {
        const data = await response.json();
        setSnapshot(data);
      }
    } catch (error) {
      console.error('Failed to fetch snapshot:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePublish = async () => {
    setIsPublishing(true);
    try {
      const response = await fetch(`/api/projects/${projectId}/publish`, {
        method: 'POST',
      });
      
      if (response.ok) {
        const result = await response.json();
        setPublishedUrl(result.publishedUrl);
        await fetchProject(); // Refresh project data
      } else {
        alert('Failed to publish project');
      }
    } catch (error) {
      alert('Error publishing project');
    } finally {
      setIsPublishing(false);
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const response = await fetch(`/api/projects/${projectId}/export/nextjs`, {
        method: 'POST',
      });
      
      if (response.ok) {
        const result = await response.json();
        // Trigger download
        window.location.href = result.downloadUrl;
      } else {
        alert('Failed to export project');
      }
    } catch (error) {
      alert('Error exporting project');
    } finally {
      setIsExporting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading project...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Project not found</h1>
          <p className="text-gray-600">The project you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {project.name}
        </h1>
        <p className="text-gray-600">
          Project ID: <code className="bg-gray-100 px-2 py-1 rounded text-sm">{project.id}</code>
        </p>
      </div>

      {!snapshot ? (
        /* No Design Imported */
        <div className="bg-white shadow rounded-lg p-8 text-center">
          <div className="text-gray-400 mb-4">
            <svg className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 className="text-xl font-medium text-gray-900 mb-4">
            No design imported yet
          </h2>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Use the Figma2Web plugin in Figma to import your design. 
            Use this project ID: <strong>{project.id}</strong>
          </p>
          
          <div className="bg-blue-50 rounded-lg p-4 max-w-md mx-auto">
            <h3 className="font-medium text-blue-900 mb-2">Import Instructions:</h3>
            <ol className="text-sm text-blue-800 text-left space-y-1">
              <li>1. Install Figma2Web plugin in Figma</li>
              <li>2. Open your design file</li>
              <li>3. Run the plugin</li>
              <li>4. Enter project ID: <code className="bg-blue-100 px-1 rounded">{project.id}</code></li>
              <li>5. Click "Extract Design" then "Upload"</li>
            </ol>
          </div>
        </div>
      ) : (
        /* Design Imported */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Preview */}
          <div className="lg:col-span-2">
            <div className="bg-white shadow rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-medium text-gray-900">Preview</h2>
              </div>
              <div className="p-6">
                <div className="figma2web-preview" style={{ height: '600px' }}>
                  <iframe
                    src={`/preview/${projectId}`}
                    title="Design Preview"
                    className="w-full h-full"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Project Info */}
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Project Info</h3>
              <dl className="space-y-2 text-sm">
                <div>
                  <dt className="text-gray-600">Pages:</dt>
                  <dd className="font-medium">{snapshot.pages.length}</dd>
                </div>
                <div>
                  <dt className="text-gray-600">Components:</dt>
                  <dd className="font-medium">{Object.keys(snapshot.nodes).length}</dd>
                </div>
                <div>
                  <dt className="text-gray-600">Assets:</dt>
                  <dd className="font-medium">{Object.keys(snapshot.assets).length}</dd>
                </div>
                <div>
                  <dt className="text-gray-600">Last Updated:</dt>
                  <dd className="font-medium">{new Date(project.updatedAt).toLocaleDateString()}</dd>
                </div>
              </dl>
            </div>

            {/* Pages */}
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Pages</h3>
              <ul className="space-y-2">
                {snapshot.pages.map((page) => (
                  <li key={page.id} className="flex items-center justify-between">
                    <span className="text-sm text-gray-900">{page.name}</span>
                    <span className="text-xs text-gray-500">{page.route}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={handlePublish}
                  disabled={isPublishing}
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isPublishing ? 'Publishing...' : 'Publish Site'}
                </button>
                
                <button
                  onClick={handleExport}
                  disabled={isExporting}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isExporting ? 'Exporting...' : 'Download Next.js Project'}
                </button>

                {publishedUrl && (
                  <a
                    href={publishedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center bg-gray-100 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-200"
                  >
                    View Published Site ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}