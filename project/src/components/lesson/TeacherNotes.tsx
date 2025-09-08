import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Users, Lightbulb, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TeacherNotes = ({ lesson }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!lesson.teacherNotes) return null;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-gray-200 dark:border-slate-700">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
      >
        <h3 className="font-semibold text-slate-800 dark:text-white flex items-center">
          <Users size={18} className="mr-2" />
          Teacher Notes
        </h3>
        {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="p-4 pt-0 space-y-4">
              {lesson.teacherNotes.demoSteps && (
                <div>
                  <h4 className="font-medium text-slate-800 dark:text-white mb-2 flex items-center">
                    <Lightbulb size={16} className="mr-1" />
                    Demo Steps:
                  </h4>
                  <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600 dark:text-slate-400">
                    {lesson.teacherNotes.demoSteps.map((step, index) => (
                      <li key={index}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}

              {lesson.teacherNotes.commonPitfalls && (
                <div>
                  <h4 className="font-medium text-slate-800 dark:text-white mb-2 flex items-center">
                    <AlertTriangle size={16} className="mr-1" />
                    Common Pitfalls:
                  </h4>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-slate-400">
                    {lesson.teacherNotes.commonPitfalls.map((pitfall, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-yellow-500 mr-2 flex-shrink-0">⚠️</span>
                        <span>{pitfall}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {lesson.teacherNotes.timing && (
                <div className="p-3 bg-blue-50 dark:bg-blue-900 rounded-lg border border-blue-200 dark:border-blue-700">
                  <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-1">Suggested Timing:</h4>
                  <p className="text-sm text-blue-700 dark:text-blue-300">{lesson.teacherNotes.timing}</p>
                </div>
              )}

              {lesson.teacherNotes.extensions && (
                <div>
                  <h4 className="font-medium text-slate-800 dark:text-white mb-2">For Advanced Students:</h4>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-slate-400">
                    {lesson.teacherNotes.extensions.map((extension, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-green-500 mr-2 flex-shrink-0">🚀</span>
                        <span>{extension}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TeacherNotes;