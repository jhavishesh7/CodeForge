import React, { useState, useRef, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { Play, RotateCcw, Maximize2 } from 'lucide-react';

const CodeEditor = ({ initialFiles, onChange }) => {
  const [files, setFiles] = useState(initialFiles);
  const [activeFile, setActiveFile] = useState('html');
  const [previewSrc, setPreviewSrc] = useState('');
  const iframeRef = useRef(null);

  const tabs = [
    { id: 'html', label: 'HTML', language: 'html' },
    { id: 'css', label: 'CSS', language: 'css' },
    { id: 'js', label: 'JavaScript', language: 'javascript' }
  ];

  useEffect(() => {
    runCode();
  }, [files]);

  const handleCodeChange = (value, fileType) => {
    const updatedFiles = {
      ...files,
      [fileType]: value || ''
    };
    setFiles(updatedFiles);
    onChange(updatedFiles);
  };

  const runCode = () => {
    const srcDoc = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Preview</title>
        <style>
          ${files.css || ''}
        </style>
      </head>
      <body>
        ${files.html || ''}
        <script>
          try {
            ${files.js || ''}
          } catch(error) {
            console.error('JavaScript Error:', error);
            document.body.insertAdjacentHTML('beforeend', 
              '<div style="color: red; font-family: monospace; margin: 10px; padding: 10px; border: 1px solid red; background: #ffeaa7;">' +
              'Error: ' + error.message + '</div>'
            );
          }
        </script>
      </body>
      </html>
    `;
    
    const blob = new Blob([srcDoc], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    setPreviewSrc(url);
    
    // Clean up previous blob URL
    return () => URL.revokeObjectURL(url);
  };

  const resetCode = () => {
    const defaultFiles = {
      html: '<!DOCTYPE html>\n<html>\n<head>\n  <title>My Project</title>\n</head>\n<body>\n  <h1>Hello World!</h1>\n</body>\n</html>',
      css: 'body {\n  font-family: Arial, sans-serif;\n  margin: 20px;\n  background: #f0f0f0;\n}\n\nh1 {\n  color: #333;\n}',
      js: '// Your JavaScript code here\nconsole.log("Hello World!");'
    };
    setFiles(defaultFiles);
    onChange(defaultFiles);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-96">
      {/* Editor Panel */}
      <div className="border border-gray-200 dark:border-slate-700 rounded-lg overflow-hidden">
        {/* Tab Header */}
        <div className="flex bg-gray-50 dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveFile(tab.id)}
              className={`px-4 py-2 text-sm font-medium border-r border-gray-200 dark:border-slate-700 transition-colors ${
                activeFile === tab.id
                  ? 'bg-white dark:bg-slate-700 text-brand-primary'
                  : 'text-gray-600 dark:text-slate-400 hover:text-gray-800 dark:hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
          <div className="flex-1" />
          <button
            onClick={resetCode}
            className="px-3 py-2 text-gray-600 dark:text-slate-400 hover:text-gray-800 dark:hover:text-slate-200 transition-colors"
            title="Reset Code"
          >
            <RotateCcw size={16} />
          </button>
          <button
            onClick={runCode}
            className="px-3 py-2 bg-brand-primary text-white hover:bg-opacity-90 transition-colors"
            title="Run Code"
          >
            <Play size={16} />
          </button>
        </div>

        {/* Editor */}
        <div className="h-80">
          <Editor
            height="100%"
            language={tabs.find(t => t.id === activeFile)?.language}
            value={files[activeFile] || ''}
            onChange={(value) => handleCodeChange(value, activeFile)}
            theme={document.documentElement.getAttribute('data-theme') === 'dark' ? 'vs-dark' : 'vs-light'}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              lineNumbers: 'on',
              wordWrap: 'on',
              automaticLayout: true,
              scrollBeyondLastLine: false,
              tabSize: 2
            }}
          />
        </div>
      </div>

      {/* Preview Panel */}
      <div className="border border-gray-200 dark:border-slate-700 rounded-lg overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 bg-gray-50 dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700">
          <span className="text-sm font-medium text-gray-600 dark:text-slate-400">Preview</span>
          <button
            onClick={() => window.open(previewSrc, '_blank')}
            className="p-1 text-gray-600 dark:text-slate-400 hover:text-gray-800 dark:hover:text-slate-200 transition-colors"
            title="Open in New Tab"
          >
            <Maximize2 size={16} />
          </button>
        </div>
        <iframe
          ref={iframeRef}
          src={previewSrc}
          className="w-full h-80 bg-white"
          sandbox="allow-scripts allow-same-origin"
          title="Code Preview"
        />
      </div>
    </div>
  );
};

export default CodeEditor;