import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, CheckCircle, Circle, Star } from 'lucide-react';
import { getHomework, updateHomework } from '../../utils/storage';

const Homework = ({ lesson, day, showHints, onComplete }) => {
  const [completedTasks, setCompletedTasks] = useState(() => getHomework(day) || []);

  const toggleTask = (taskIndex) => {
    const newCompleted = completedTasks.includes(taskIndex)
      ? completedTasks.filter(index => index !== taskIndex)
      : [...completedTasks, taskIndex];
    
    setCompletedTasks(newCompleted);
    updateHomework(day, newCompleted);
    
    if (newCompleted.length === lesson.homework?.tasks?.length) {
      onComplete();
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-slate-700">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
          <FileText className="inline mr-3" size={24} />
          Homework Assignment
        </h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600 dark:text-slate-400">
            {completedTasks.length}/{lesson.homework?.tasks?.length || 0} Complete
          </span>
          {completedTasks.length === lesson.homework?.tasks?.length && (
            <Star className="text-yellow-500 fill-current" size={20} />
          )}
        </div>
      </div>

      {lesson.homework?.description && (
        <div className="mb-6">
          <p className="text-gray-600 dark:text-slate-400">{lesson.homework.description}</p>
        </div>
      )}

      <div className="space-y-4">
        {lesson.homework?.tasks?.map((task, index) => {
          const isCompleted = completedTasks.includes(index);
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-lg border transition-all cursor-pointer ${
                isCompleted
                  ? 'bg-green-50 dark:bg-green-900 border-green-200 dark:border-green-700'
                  : 'bg-gray-50 dark:bg-slate-700 border-gray-200 dark:border-slate-600 hover:border-brand-primary'
              }`}
              onClick={() => toggleTask(index)}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-0.5">
                  {isCompleted ? (
                    <CheckCircle className="text-green-500" size={20} />
                  ) : (
                    <Circle className="text-gray-400" size={20} />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className={`font-medium ${isCompleted ? 'line-through text-green-700 dark:text-green-300' : 'text-slate-800 dark:text-white'}`}>
                    Task {index + 1}: {task.title}
                  </h3>
                  <p className={`text-sm mt-1 ${isCompleted ? 'text-green-600 dark:text-green-400' : 'text-gray-600 dark:text-slate-400'}`}>
                    {task.description}
                  </p>
                  {task.requirements && (
                    <div className="mt-2">
                      <p className="text-xs font-medium text-gray-700 dark:text-slate-300 mb-1">Requirements:</p>
                      <ul className="text-xs text-gray-600 dark:text-slate-400 space-y-1">
                        {task.requirements.map((req, reqIndex) => (
                          <li key={reqIndex}>• {req}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {lesson.homework?.rubric && (
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg border border-blue-200 dark:border-blue-700">
          <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">📋 Grading Rubric:</h4>
          <div className="space-y-2">
            {Object.entries(lesson.homework.rubric).map(([criteria, percentage]) => (
              <div key={criteria} className="flex justify-between text-sm">
                <span className="text-blue-700 dark:text-blue-300">{criteria}</span>
                <span className="text-blue-800 dark:text-blue-200 font-medium">{percentage}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {showHints && lesson.homework?.hints && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900 rounded-lg border border-yellow-200 dark:border-yellow-700"
        >
          <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">💡 Homework Hints:</h4>
          <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
            {lesson.homework.hints.map((hint, index) => (
              <li key={index}>• {hint}</li>
            ))}
          </ul>
        </motion.div>
      )}
    </div>
  );
};

export default Homework;