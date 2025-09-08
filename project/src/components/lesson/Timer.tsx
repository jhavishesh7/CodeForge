import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Clock } from 'lucide-react';
import { getTimeSpent, updateTimeSpent } from '../../utils/storage';

const Timer = ({ day }) => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [preset, setPreset] = useState(25 * 60); // 25 minutes default
  const intervalRef = useRef(null);

  const presets = [
    { label: 'Theory', minutes: 15 },
    { label: 'Practice', minutes: 25 },
    { label: 'Break', minutes: 5 },
    { label: 'Review', minutes: 10 }
  ];

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime(prevTime => {
          const newTime = prevTime + 1;
          updateTimeSpent(day, getTimeSpent()[`day${day}`] + 1 || 1);
          return newTime;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, day]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTime(0);
  };

  const setPresetTimer = (minutes) => {
    setPreset(minutes * 60);
    setTime(0);
    setIsRunning(false);
  };

  const progress = preset > 0 ? (time / preset) * 100 : 0;
  const isCompleted = time >= preset && preset > 0;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-800 dark:text-white flex items-center">
          <Clock size={18} className="mr-2" />
          Focus Timer
        </h3>
      </div>

      {/* Circular Progress */}
      <div className="flex justify-center mb-4">
        <div className="relative w-24 h-24">
          <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 96 96">
            <circle
              cx="48"
              cy="48"
              r="40"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-gray-200 dark:text-slate-700"
            />
            <motion.circle
              cx="48"
              cy="48"
              r="40"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className={`${isCompleted ? 'text-green-500' : 'text-brand-primary'}`}
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: Math.min(progress / 100, 1) }}
              transition={{ duration: 0.5 }}
              strokeDasharray={251.2}
              strokeDashoffset={251.2 * (1 - Math.min(progress / 100, 1))}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg font-bold text-slate-800 dark:text-white">
              {formatTime(time)}
            </span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center space-x-2 mb-4">
        <button
          onClick={toggleTimer}
          className={`p-2 rounded-lg transition-colors ${
            isRunning
              ? 'bg-red-500 hover:bg-red-600 text-white'
              : 'bg-brand-primary hover:bg-opacity-90 text-white'
          }`}
        >
          {isRunning ? <Pause size={20} /> : <Play size={20} />}
        </button>
        
        <button
          onClick={resetTimer}
          className="p-2 bg-gray-100 dark:bg-slate-700 rounded-lg hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors"
        >
          <RotateCcw size={20} />
        </button>
      </div>

      {/* Presets */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-gray-600 dark:text-slate-400 text-center">
          Quick Start:
        </p>
        <div className="grid grid-cols-2 gap-2">
          {presets.map((p) => (
            <button
              key={p.label}
              onClick={() => setPresetTimer(p.minutes)}
              className="text-xs px-2 py-1 bg-gray-100 dark:bg-slate-700 rounded hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors"
            >
              {p.label} ({p.minutes}m)
            </button>
          ))}
        </div>
      </div>

      {isCompleted && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-4 text-center text-green-500 font-medium text-sm"
        >
          🎉 Time's up! Great job staying focused!
        </motion.div>
      )}
    </div>
  );
};

export default Timer;