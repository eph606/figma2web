import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { ProjectSnapshot } from '@figma2web/core';

interface Message {
  type: string;
  message?: string;
  data?: ProjectSnapshot;
}

function App() {
  const [status, setStatus] = useState<string>('Ready to extract design');
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractedData, setExtractedData] = useState<ProjectSnapshot | null>(null);
  const [apiUrl, setApiUrl] = useState('http://localhost:3001');
  const [projectId, setProjectId] = useState('');

  // Debug: Log when component mounts
  useEffect(() => {
    console.log('Figma2Web plugin UI loaded');
  }, []);

  useEffect(() => {
    window.onmessage = (event) => {
      const msg: Message = event.data.pluginMessage;
      
      switch (msg.type) {
        case 'status':
          setStatus(msg.message || '');
          break;
        case 'extraction-complete':
          setIsExtracting(false);
          setExtractedData(msg.data || null);
          setStatus('Extraction complete! Ready to upload.');
          break;
        case 'error':
          setIsExtracting(false);
          setStatus(`Error: ${msg.message}`);
          break;
      }
    };
  }, []);

  const handleExtract = () => {
    setIsExtracting(true);
    setStatus('Extracting design...');
    parent.postMessage({ pluginMessage: { type: 'extract-design' } }, '*');
  };

  const handleUpload = async () => {
    if (!extractedData || !projectId) {
      setStatus('Please extract design and enter project ID first');
      return;
    }

    try {
      setStatus('Uploading to backend...');
      
      const response = await fetch(`${apiUrl}/api/projects/${projectId}/import`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(extractedData)
      });

      if (response.ok) {
        setStatus('Upload successful! Check your web app.');
      } else {
        const error = await response.text();
        setStatus(`Upload failed: ${error}`);
      }
    } catch (error) {
      setStatus(`Upload error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleClose = () => {
    parent.postMessage({ pluginMessage: { type: 'close' } }, '*');
  };

  return (
    <div style={{ padding: '16px', fontFamily: 'Inter, sans-serif' }}>
      <h2 style={{ margin: '0 0 16px 0', fontSize: '18px', fontWeight: '600' }}>
        Figma2Web
      </h2>
      
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500' }}>
          Backend URL:
        </label>
        <input
          type="text"
          value={apiUrl}
          onChange={(e) => setApiUrl(e.target.value)}
          style={{
            width: '100%',
            padding: '8px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            fontSize: '12px'
          }}
        />
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500' }}>
          Project ID:
        </label>
        <input
          type="text"
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
          placeholder="Enter project ID"
          style={{
            width: '100%',
            padding: '8px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            fontSize: '12px'
          }}
        />
      </div>

      <div style={{ marginBottom: '16px' }}>
        <button
          onClick={handleExtract}
          disabled={isExtracting}
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: isExtracting ? '#ccc' : '#0066cc',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: isExtracting ? 'not-allowed' : 'pointer'
          }}
        >
          {isExtracting ? 'Extracting...' : 'Extract Design'}
        </button>
      </div>

      {extractedData && (
        <div style={{ marginBottom: '16px' }}>
          <button
            onClick={handleUpload}
            disabled={!projectId}
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: !projectId ? '#ccc' : '#00aa44',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: !projectId ? 'not-allowed' : 'pointer'
            }}
          >
            Upload to Backend
          </button>
        </div>
      )}

      <div style={{ marginBottom: '16px' }}>
        <button
          onClick={handleClose}
          style={{
            width: '100%',
            padding: '8px',
            backgroundColor: 'transparent',
            color: '#666',
            border: '1px solid #ccc',
            borderRadius: '4px',
            fontSize: '12px',
            cursor: 'pointer'
          }}
        >
          Close
        </button>
      </div>

      <div style={{
        padding: '12px',
        backgroundColor: '#f5f5f5',
        borderRadius: '4px',
        fontSize: '12px',
        color: '#666',
        minHeight: '60px'
      }}>
        <strong>Status:</strong><br />
        {status}
      </div>

      {extractedData && (
        <div style={{
          marginTop: '16px',
          padding: '12px',
          backgroundColor: '#e8f5e8',
          borderRadius: '4px',
          fontSize: '11px',
          color: '#333'
        }}>
          <strong>Extracted:</strong><br />
          • {extractedData.pages.length} pages<br />
          • {Object.keys(extractedData.nodes).length} nodes<br />
          • {Object.keys(extractedData.assets).length} assets<br />
          • {extractedData.interactions.length} interactions
        </div>
      )}
    </div>
  );
}

// Create root and render
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('react-page');
  if (container) {
    const root = createRoot(container);
    root.render(<App />);
  } else {
    console.error('Could not find react-page element');
  }
});

// Fallback for when DOMContentLoaded has already fired
if (document.readyState === 'loading') {
  // DOM is still loading, wait for DOMContentLoaded
} else {
  // DOM is already loaded
  const container = document.getElementById('react-page');
  if (container) {
    const root = createRoot(container);
    root.render(<App />);
  } else {
    console.error('Could not find react-page element');
  }
}