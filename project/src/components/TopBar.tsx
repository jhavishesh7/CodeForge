import React, { useState } from 'react';
import { Search, Sun, Moon, Play, Settings, Download, Share } from 'lucide-react';
import { getProgress } from '../utils/storage';
import { lessons } from '../data/lessons';

const TopBar = ({ currentDay, isDark, setIsDark, isPresenterMode, setIsPresenterMode, currentView, setCurrentView }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const progress = getProgress();
  
  const getTotalProgress = () => {
    let completed = 0;
    let total = 0;
    lessons.forEach((_, index) => {
      const day = index + 1;
      const dayProgress = progress[`day${day}`] || {};
      const dayCompleted = [
        dayProgress.theory,
        dayProgress.practical,
        dayProgress.homework?.length > 0,
        dayProgress.quiz
      ].filter(Boolean).length;
      completed += dayCompleted;
      total += 4;
    });
    return Math.round((completed / total) * 100);
  };

  const handleExportProject = () => {
    // Create a simple export functionality
    const data = {
      progress: getProgress(),
      timestamp: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bootcamp-progress-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <header className="bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left side */}
        <div className="flex items-center space-x-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-800 dark:text-white">
              {currentView === 'dashboard' 
                ? 'Dashboard' 
                : `Day ${currentDay}: ${lessons[currentDay - 1]?.title}`
              }
            </h2>
            <div className="flex items-center space-x-4 mt-1">
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-gray-200 dark:bg-slate-600 rounded-full h-2">
                  <div
                    className="bg-brand-primary h-2 rounded-full transition-all duration-500"
                    style={{ width: `${getTotalProgress()}%` }}
                  />
                </div>
                <span className="text-sm text-gray-600 dark:text-slate-400">
                  {getTotalProgress()}% Complete
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Center - Search */}
        <div className="flex-1 max-w-md mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search lessons..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 focus:ring-2 focus:ring-brand-primary focus:border-transparent"
            />
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-3">
          <button
            onClick={handleExportProject}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
            title="Export Progress"
          >
            <Download size={20} />
          </button>
          
          <button
            onClick={() => setIsPresenterMode(!isPresenterMode)}
            className={`p-2 rounded-lg transition-colors ${
              isPresenterMode 
                ? 'bg-brand-primary text-white' 
                : 'hover:bg-gray-100 dark:hover:bg-slate-700'
            }`}
            title="Presenter Mode"
          >
            <Play size={20} />
          </button>

          <button
            onClick={() => setIsDark(!isDark)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
            title="Toggle Theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default TopBar;