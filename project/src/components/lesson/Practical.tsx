import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Play, RotateCcw, Download, Copy } from 'lucide-react';
import CodeEditor from '../CodeEditor';
import { getCodeDraft, saveCodeDraft } from '../../utils/storage';

const Practical = ({ lesson, day, showHints, onComplete }) => {
  const [currentFiles, setCurrentFiles] = useState(() => {
    const saved = getCodeDraft(day);
    return saved || lesson.practical?.defaultCode || {
      html: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Practice</title>\n</head>\n<body>\n  <h1>Hello World!</h1>\n</body>\n</html>',
      css: 'body {\n  font-family: Arial, sans-serif;\n  padding: 20px;\n}',
      js: '// Your JavaScript code here\nconsole.log("Hello World!");'
    };
  });

  const [isCompleted, setIsCompleted] = useState(false);

  const handleCodeChange = (files) => {
    setCurrentFiles(files);
    saveCodeDraft(day, files);
  };

  const handleComplete = () => {
    setIsCompleted(true);
    onComplete();
  };

  const resetCode = () => {
    const defaultCode = lesson.practical?.defaultCode || {
      html: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Practice</title>\n</head>\n<body>\n  <h1>Hello World!</h1>\n</body>\n</html>',
      css: 'body {\n  font-family: Arial, sans-serif;\n  padding: 20px;\n}',
      js: '// Your JavaScript code here\nconsole.log("Hello World!");'
    };
    setCurrentFiles(defaultCode);
    saveCodeDraft(day, defaultCode);
  };

  const exportProject = () => {
    const zip = `
<!-- HTML File -->
${currentFiles.html}

/* CSS File */
${currentFiles.css}

// JavaScript File
${currentFiles.js}
    `.trim();

    const blob = new Blob([zip], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `day-${day}-project.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-gray-200 dark:border-slate-700">
      <div className="p-6 border-b border-gray-200 dark:border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
            <Code className="inline mr-3" size={24} />
            Practical Exercise
          </h2>
          <div className="flex items-center space-x-3">
            <button
              onClick={resetCode}
              className="flex items-center space-x-2 px-3 py-2 bg-gray-100 dark:bg-slate-700 rounded-lg hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors"
              title="Reset to Default"
            >
              <RotateCcw size={16} />
              <span>Reset</span>
            </button>
            
            <button
              onClick={exportProject}
              className="flex items-center space-x-2 px-3 py-2 bg-gray-100 dark:bg-slate-700 rounded-lg hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors"
              title="Export Project"
            >
              <Download size={16} />
              <span>Export</span>
            </button>

            {!isCompleted && (
              <button
                onClick={handleComplete}
                className="px-4 py-2 bg-brand-primary text-white rounded-lg hover:bg-opacity-90 transition-colors"
              >
                Mark as Complete
              </button>
            )}
          </div>
        </div>

        {lesson.practical?.instructions && (
          <div className="mb-4">
            <h3 className="font-semibold text-slate-800 dark:text-white mb-2">Instructions:</h3>
            <p className="text-gray-600 dark:text-slate-400">{lesson.practical.instructions}</p>
          </div>
        )}
      </div>

      <div className="p-6">
        <CodeEditor
          initialFiles={currentFiles}
          onChange={handleCodeChange}
        />

        {showHints && lesson.practical?.hints && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900 rounded-lg border border-yellow-200 dark:border-yellow-700"
          >
            <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">💡 Hints:</h4>
            <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
              {lesson.practical.hints.map((hint, index) => (
                <li key={index}>• {hint}</li>
              ))}
            </ul>
          </motion.div>
        )}

        {lesson.practical?.challenges && (
          <div className="mt-6 p-4 bg-purple-50 dark:bg-purple-900 rounded-lg border border-purple-200 dark:border-purple-700">
            <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">🚀 Extra Challenges:</h4>
            <ul className="text-sm text-purple-700 dark:text-purple-300 space-y-1">
              {lesson.practical.challenges.map((challenge, index) => (
                <li key={index}>• {challenge}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Practical;