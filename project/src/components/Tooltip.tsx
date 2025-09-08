import React from 'react';
import { motion } from 'framer-motion';
import { Clock, CheckSquare } from 'lucide-react';

const Tooltip = ({ lesson, day }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      className="absolute left-full ml-2 top-0 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded-lg shadow-lg p-4 w-80 z-50"
    >
      <h4 className="font-semibold text-slate-800 dark:text-white mb-2">Today's Goal</h4>
      <p className="text-sm text-gray-600 dark:text-slate-400 mb-3">{lesson.goal}</p>
      
      <div className="flex items-center text-sm text-gray-600 dark:text-slate-400 mb-3">
        <Clock size={14} className="mr-1" />
        <span>{lesson.estimatedTime}</span>
      </div>
      
      <div className="space-y-2">
        <h5 className="text-sm font-medium text-slate-800 dark:text-white">Checklist:</h5>
        {lesson.checklist?.map((item, index) => (
          <div key={index} className="flex items-center text-sm">
            <CheckSquare size={14} className="mr-2 text-green-500" />
            <span className="text-gray-600 dark:text-slate-400">{item}</span>
          </div>
        ))}
      </div>
      
      <div className="mt-3 pt-3 border-t border-gray-200 dark:border-slate-600">
        <div className="text-xs text-gray-500 dark:text-slate-500">
          Theory: 30% • Practice: 40% • Homework: 20% • Quiz: 10%
        </div>
      </div>
    </motion.div>
  );
};

export default Tooltip;