import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Play, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import CodeBlock from '../CodeBlock';

const Theory = ({ lesson, showHints, isPresenterMode, onComplete }) => {
  const [expandedSections, setExpandedSections] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);

  const toggleSection = (index) => {
    setExpandedSections(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const handleComplete = () => {
    setIsCompleted(true);
    onComplete();
  };

  return (
    <div className={`bg-white dark:bg-slate-800 rounded-lg p-6 ${isPresenterMode ? 'text-white bg-transparent' : 'shadow-sm border border-gray-200 dark:border-slate-700'}`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className={`text-2xl font-bold ${isPresenterMode ? 'text-4xl' : 'text-slate-800 dark:text-white'}`}>
          <BookOpen className="inline mr-3" size={isPresenterMode ? 32 : 24} />
          Theory & Concepts
        </h2>
        {!isCompleted && !isPresenterMode && (
          <button
            onClick={handleComplete}
            className="px-4 py-2 bg-brand-primary text-white rounded-lg hover:bg-opacity-90 transition-colors"
          >
            Mark as Complete
          </button>
        )}
      </div>

      <div className={`prose ${isPresenterMode ? 'prose-2xl prose-invert' : 'prose-slate dark:prose-invert'} max-w-none`}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {lesson.theory?.map((section, index) => (
            <div key={index} className="mb-8">
              {section.title && (
                <h3 className={`${isPresenterMode ? 'text-3xl text-brand-accent' : ''} flex items-center cursor-pointer`}
                    onClick={() => toggleSection(index)}>
                  {section.title}
                  {!isPresenterMode && (
                    expandedSections[index] ? <ChevronUp className="ml-2" size={20} /> : <ChevronDown className="ml-2" size={20} />
                  )}
                </h3>
              )}
              
              <motion.div
                initial={false}
                animate={{
                  height: isPresenterMode || expandedSections[index] || !section.title ? 'auto' : 0,
                  opacity: isPresenterMode || expandedSections[index] || !section.title ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className={`${isPresenterMode ? 'text-xl leading-relaxed' : ''}`}>
                  {section.content && (
                    <p className="mb-4">{section.content}</p>
                  )}
                  
                  {section.codeExample && (
                    <div className="my-6">
                      <CodeBlock
                        code={section.codeExample.code}
                        language={section.codeExample.language || 'html'}
                        explanation={section.codeExample.explanation}
                        showHints={showHints}
                        isPresenterMode={isPresenterMode}
                      />
                    </div>
                  )}
                  
                  {section.keyPoints && (
                    <div className="my-4">
                      <h4 className={`${isPresenterMode ? 'text-2xl' : ''} font-semibold mb-3`}>Key Points:</h4>
                      <ul className="space-y-2">
                        {section.keyPoints.map((point, pointIndex) => (
                          <li key={pointIndex} className="flex items-start">
                            <span className="text-brand-primary mr-2">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>

      {showHints && !isPresenterMode && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-6 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg border border-blue-200 dark:border-blue-700"
        >
          <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">💡 Study Tips:</h4>
          <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
            <li>• Take notes on key concepts as you read</li>
            <li>• Try to explain each concept in your own words</li>
            <li>• Copy and run the code examples to see them in action</li>
            <li>• Don't rush - understanding is more important than speed</li>
          </ul>
        </motion.div>
      )}
    </div>
  );
};

export default Theory;