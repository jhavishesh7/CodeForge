import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Home, BookOpen, Trophy, Clock, Star } from 'lucide-react';
import { getProgress, getTimeSpent } from '../utils/storage';
import { lessons } from '../data/lessons';
import Tooltip from './Tooltip';

const Sidebar = ({ currentDay, setCurrentDay, collapsed, setCollapsed, currentView, setCurrentView }) => {
  const [hoveredDay, setHoveredDay] = useState(null);
  const progress = getProgress();
  const timeSpent = getTimeSpent();

  const getDayProgress = (day) => {
    const dayProgress = progress[`day${day}`] || {};
    const completed = [dayProgress.theory, dayProgress.practical, dayProgress.homework?.length > 0, dayProgress.quiz]
      .filter(Boolean).length;
    return (completed / 4) * 100;
  };

  const getDayTime = (day) => {
    const time = timeSpent[`day${day}`] || 0;
    return Math.round(time / 60); // minutes
  };

  return (
    <>
      <motion.div
        className={`fixed left-0 top-0 h-full bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 z-40 ${
          collapsed ? 'w-16' : 'w-80'
        } transition-all duration-300`}
        initial={false}
        animate={{ width: collapsed ? 64 : 320 }}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-200 dark:border-slate-700">
          <div className="flex items-center justify-between">
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <h1 className="text-xl font-bold text-slate-800 dark:text-white">
                  <span className="text-brand-primary">Code</span>Forge
                </h1>
                <p className="text-sm text-gray-600 dark:text-slate-400">12-Day Bootcamp</p>
              </motion.div>
            )}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
            >
              {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="p-4">
          {!collapsed && (
            <div className="space-y-2 mb-6">
              <button
                onClick={() => setCurrentView('dashboard')}
                className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                  currentView === 'dashboard'
                    ? 'bg-brand-primary text-white'
                    : 'hover:bg-gray-100 dark:hover:bg-slate-700'
                }`}
              >
                <Home size={20} />
                <span>Dashboard</span>
              </button>
            </div>
          )}

          {/* Day List */}
          <div className="space-y-2">
            {lessons.map((lesson, index) => {
              const day = index + 1;
              const progressPercent = getDayProgress(day);
              const timeSpentMinutes = getDayTime(day);
              const isSelected = currentDay === day && currentView === 'lesson';
              
              return (
                <div
                  key={day}
                  className={`relative ${isSelected ? 'ring-2 ring-brand-primary ring-opacity-50 rounded-lg' : ''}`}
                  onMouseEnter={() => setHoveredDay(day)}
                  onMouseLeave={() => setHoveredDay(null)}
                >
                  <button
                    onClick={() => {
                      setCurrentDay(day);
                      setCurrentView('lesson');
                    }}
                    className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                      isSelected
                        ? 'bg-brand-primary text-white shadow-md'
                        : 'hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex-shrink-0">
                      {collapsed ? (
                        <div className={`w-6 h-6 rounded-full text-xs flex items-center justify-center ${
                          isSelected 
                            ? 'bg-brand-primary text-white' 
                            : 'bg-gray-200 dark:bg-slate-600 text-gray-700 dark:text-slate-300'
                        }`}>
                          {day}
                        </div>
                      ) : (
                        <div className="relative">
                          <BookOpen size={20} />
                          {progressPercent > 0 && (
                            <div className="absolute -top-1 -right-1">
                              <Star size={12} className="text-yellow-400 fill-current" />
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    {!collapsed && (
                      <div className="flex-1 text-left">
                        <div className="font-medium">Day {day}</div>
                        <div className="text-sm opacity-70">{lesson.title}</div>
                        <div className="flex items-center space-x-2 mt-1">
                          <div className="flex-1 bg-gray-200 dark:bg-slate-600 rounded-full h-1">
                            <div
                              className="bg-brand-primary h-1 rounded-full transition-all"
                              style={{ width: `${progressPercent}%` }}
                            />
                          </div>
                          <div className="flex items-center text-xs">
                            <Clock size={10} className="mr-1" />
                            {timeSpentMinutes}m
                          </div>
                        </div>
                      </div>
                    )}
                  </button>

                  {/* Tooltip */}
                  <AnimatePresence>
                    {hoveredDay === day && !collapsed && (
                      <Tooltip lesson={lesson} day={day} />
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Sidebar;