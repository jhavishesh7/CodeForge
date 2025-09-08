import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Play, Pause, RotateCcw, CheckCircle, Trophy, Lightbulb } from 'lucide-react';
import Theory from './lesson/Theory';
import Practical from './lesson/Practical';
import Homework from './lesson/Homework';
import Quiz from './lesson/Quiz';
import Timer from './lesson/Timer';
import Flowchart from './lesson/Flowchart';
import ProgressChart from './lesson/ProgressChart';
import TeacherNotes from './lesson/TeacherNotes';
import { lessons } from '../data/lessons';
import { getProgress, updateProgress } from '../utils/storage';
import confetti from 'canvas-confetti';

const LessonPage = ({ day, isPresenterMode }) => {
  const [activeTab, setActiveTab] = useState('theory');
  const [showHints, setShowHints] = useState(false);
  const lesson = lessons[day - 1];
  const progress = getProgress();
  const dayProgress = progress[`day${day}`] || {};

  const tabs = [
    { id: 'theory', label: 'Theory', icon: '📚' },
    { id: 'practical', label: 'Practical', icon: '💻' },
    { id: 'homework', label: 'Homework', icon: '📝' },
    { id: 'quiz', label: 'Quiz', icon: '❓' }
  ];

  const getTabProgress = (tabId) => {
    switch (tabId) {
      case 'theory': return dayProgress.theory || false;
      case 'practical': return dayProgress.practical || false;
      case 'homework': return dayProgress.homework?.length > 0 || false;
      case 'quiz': return dayProgress.quiz || false;
      default: return false;
    }
  };

  const handleTabComplete = (tabId) => {
    if (!getTabProgress(tabId)) {
      updateProgress(day, tabId, true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const getTotalDayProgress = () => {
    const completed = tabs.filter(tab => getTabProgress(tab.id)).length;
    return (completed / tabs.length) * 100;
  };

  useEffect(() => {
    if (getTotalDayProgress() === 100) {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#0ea5a4', '#ffb703', '#8b5cf6']
      });
    }
  }, [dayProgress]);

  if (isPresenterMode) {
    return (
      <div className="min-h-screen bg-slate-900 text-white p-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-6xl font-bold mb-4">{lesson.title}</h1>
            <p className="text-2xl text-brand-accent">Day {day} of 12</p>
            <div className="mt-8 text-xl">{lesson.estimatedTime}</div>
          </motion.div>
          <Theory lesson={lesson} isPresenterMode={true} onComplete={() => handleTabComplete('theory')} />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">
              {lesson.title}
            </h1>
            <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-slate-400">
              <span className="flex items-center">
                <Clock size={16} className="mr-1" />
                {lesson.estimatedTime}
              </span>
              <span className={`px-2 py-1 rounded-full text-xs ${
                lesson.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
                lesson.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {lesson.difficulty}
              </span>
              <div className="flex items-center">
                <Trophy className="mr-1" size={16} />
                <span>{Math.round(getTotalDayProgress())}% Complete</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowHints(!showHints)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                showHints 
                  ? 'bg-brand-primary text-white' 
                  : 'bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600'
              }`}
            >
              <Lightbulb size={16} />
              <span>Hints</span>
            </button>
            
            <Timer day={day} />
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-brand-primary to-brand-accent h-3 rounded-full transition-all duration-500"
            style={{ width: `${getTotalDayProgress()}%` }}
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="flex space-x-1 bg-gray-100 dark:bg-slate-800 p-1 rounded-lg">
          {tabs.map((tab) => {
            const isCompleted = getTabProgress(tab.id);
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors relative ${
                  activeTab === tab.id
                    ? 'bg-white dark:bg-slate-700 text-brand-primary shadow-sm'
                    : 'text-gray-600 dark:text-slate-400 hover:text-gray-800 dark:hover:text-slate-200'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                {isCompleted && (
                  <CheckCircle size={16} className="text-green-500" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'theory' && (
              <Theory lesson={lesson} showHints={showHints} onComplete={() => handleTabComplete('theory')} />
            )}
            {activeTab === 'practical' && (
              <Practical lesson={lesson} day={day} showHints={showHints} onComplete={() => handleTabComplete('practical')} />
            )}
            {activeTab === 'homework' && (
              <Homework lesson={lesson} day={day} showHints={showHints} onComplete={() => handleTabComplete('homework')} />
            )}
            {activeTab === 'quiz' && (
              <Quiz lesson={lesson} day={day} showHints={showHints} onComplete={() => handleTabComplete('quiz')} />
            )}
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Flowchart lesson={lesson} />
          <ProgressChart day={day} />
          <TeacherNotes lesson={lesson} />
        </div>
      </div>
    </div>
  );
};

export default LessonPage;