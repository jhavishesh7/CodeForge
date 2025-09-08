import React, { useEffect, useRef, useState } from 'react';
import { GitBranch, X, Maximize2 } from 'lucide-react';
import mermaid from 'mermaid';

const Flowchart = ({ lesson }) => {
  const chartRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (lesson.flowchart && chartRef.current) {
      mermaid.initialize({
        startOnLoad: false,
        theme: document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'default',
        themeVariables: {
          primaryColor: '#0ea5a4',
          primaryTextColor: '#ffffff',
          primaryBorderColor: '#0ea5a4',
          lineColor: '#6b7280',
          sectionBkgColor: '#f3f4f6',
          altSectionBkgColor: '#ffffff',
          gridColor: '#e5e7eb',
          secondaryColor: '#ffb703',
          tertiaryColor: '#f3f4f6'
        }
      });

      const renderChart = async () => {
        try {
          chartRef.current.innerHTML = '';
          const { svg } = await mermaid.render(`chart-${Date.now()}`, lesson.flowchart);
          chartRef.current.innerHTML = svg;
        } catch (error) {
          console.error('Error rendering flowchart:', error);
          chartRef.current.innerHTML = '<p class="text-red-500">Error rendering flowchart</p>';
        }
      };

      renderChart();
    }
  }, [lesson.flowchart]);

  // Handle escape key to close fullscreen
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };

    if (isFullscreen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isFullscreen]);

  if (!lesson.flowchart) return null;

  return (
    <>
      <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-slate-700 group relative">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-800 dark:text-white flex items-center">
            <GitBranch size={18} className="mr-2" />
            Concept Flow
          </h3>
          <button
            onClick={() => setIsFullscreen(true)}
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-1 rounded hover:bg-gray-100 dark:hover:bg-slate-700"
            title="View fullscreen"
          >
            <Maximize2 size={16} />
          </button>
        </div>
        <div 
          ref={chartRef}
          className="mermaid-chart overflow-auto cursor-pointer"
          style={{ minHeight: '200px' }}
          onClick={() => setIsFullscreen(true)}
          title="Click to view fullscreen"
        />
      </div>

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-75 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-lg w-full h-full max-w-7xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-slate-700">
              <h3 className="text-xl font-semibold text-slate-800 dark:text-white flex items-center">
                <GitBranch size={20} className="mr-2" />
                Concept Flow - {lesson.title}
              </h3>
              <button
                onClick={() => setIsFullscreen(false)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
                title="Close fullscreen"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-4">
              <div 
                ref={chartRef}
                className="mermaid-chart w-full h-full flex items-center justify-center"
                style={{ minHeight: '400px' }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Flowchart;