import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import LessonPage from './components/LessonPage';
import Dashboard from './components/Dashboard';
import { useLocalStorage } from './hooks/useLocalStorage';
import { initializeProgress } from './utils/storage';
import './styles/animations.css';

function App() {
  const [currentDay, setCurrentDay] = useState(1);
  const [currentView, setCurrentView] = useState('lesson'); // lesson, dashboard
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isDark, setIsDark] = useLocalStorage('theme-dark', true);
  const [isPresenterMode, setIsPresenterMode] = useState(false);

  useEffect(() => {
    initializeProgress();
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="flex h-screen">
        {/* Sidebar */}
        <Sidebar
          currentDay={currentDay}
          setCurrentDay={setCurrentDay}
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
          currentView={currentView}
          setCurrentView={setCurrentView}
        />

        {/* Main Content */}
        <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-80'}`}>
          <TopBar
            currentDay={currentDay}
            isDark={isDark}
            setIsDark={setIsDark}
            isPresenterMode={isPresenterMode}
            setIsPresenterMode={setIsPresenterMode}
            currentView={currentView}
            setCurrentView={setCurrentView}
          />

          <main className="flex-1 overflow-auto">
            {currentView === 'dashboard' ? (
              <Dashboard />
            ) : (
              <motion.div
                key={currentDay}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <LessonPage
                  day={currentDay}
                  isPresenterMode={isPresenterMode}
                />
              </motion.div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;