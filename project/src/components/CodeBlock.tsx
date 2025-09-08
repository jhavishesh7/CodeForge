import React, { useState } from 'react';
import { Copy, Play, ChevronDown, ChevronUp } from 'lucide-react';
import Editor from '@monaco-editor/react';

const CodeBlock = ({ code, language = 'javascript', explanation, showHints, isPresenterMode }) => {
  const [copied, setCopied] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const runCode = () => {
    // Create a simple preview for HTML/CSS/JS
    if (language === 'html' || language === 'javascript') {
      const newWindow = window.open('', '_blank');
      newWindow.document.write(code);
      newWindow.document.close();
    }
  };

  return (
    <div className={`border rounded-lg overflow-hidden ${isPresenterMode ? 'border-slate-600' : 'border-gray-200 dark:border-slate-700'}`}>
      <div className={`flex items-center justify-between px-4 py-2 ${isPresenterMode ? 'bg-slate-800' : 'bg-gray-50 dark:bg-slate-800'} border-b border-gray-200 dark:border-slate-700`}>
        <span className={`text-sm font-mono ${isPresenterMode ? 'text-white' : 'text-gray-600 dark:text-slate-400'}`}>
          {language}
        </span>
        <div className="flex items-center space-x-2">
          {explanation && (
            <button
              onClick={() => setShowExplanation(!showExplanation)}
              className={`flex items-center space-x-1 px-2 py-1 rounded text-xs transition-colors ${
                showExplanation 
                  ? 'bg-brand-primary text-white' 
                  : 'bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600'
              }`}
            >
              <span>Explain</span>
              {showExplanation ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            </button>
          )}
          <button
            onClick={copyToClipboard}
            className="flex items-center space-x-1 px-2 py-1 bg-gray-200 dark:bg-slate-700 rounded text-xs hover:bg-gray-300 dark:hover:bg-slate-600 transition-colors"
            title="Copy code"
          >
            <Copy size={12} />
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>
          {(language === 'html' || language === 'javascript') && (
            <button
              onClick={runCode}
              className="flex items-center space-x-1 px-2 py-1 bg-brand-primary text-white rounded text-xs hover:bg-opacity-90 transition-colors"
              title="Run code"
            >
              <Play size={12} />
              <span>Run</span>
            </button>
          )}
        </div>
      </div>
      
      <div className={isPresenterMode ? 'text-lg' : ''}>
        <Editor
          height={isPresenterMode ? "400px" : "200px"}
          language={language}
          value={code}
          theme={document.documentElement.getAttribute('data-theme') === 'dark' ? 'vs-dark' : 'vs-light'}
          options={{
            readOnly: true,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            fontSize: isPresenterMode ? 18 : 14,
            lineNumbers: 'on',
            folding: false,
            wordWrap: 'on'
          }}
        />
      </div>

      {showExplanation && explanation && (
        <div className={`p-4 ${isPresenterMode ? 'bg-slate-800 text-white' : 'bg-blue-50 dark:bg-blue-900'} border-t border-gray-200 dark:border-slate-700`}>
          <h4 className={`font-medium mb-2 ${isPresenterMode ? 'text-xl text-brand-accent' : 'text-blue-800 dark:text-blue-200'}`}>
            💡 Explanation:
          </h4>
          <p className={`text-sm ${isPresenterMode ? 'text-lg text-gray-100' : 'text-blue-700 dark:text-blue-300'}`}>
            {explanation}
          </p>
        </div>
      )}
    </div>
  );
};

export default CodeBlock;