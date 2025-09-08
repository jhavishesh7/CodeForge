import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Clock, Star, BookOpen, Code, Target } from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar, Line, Pie } from 'react-chartjs-2';
import { getProgress, getTimeSpent, getBadges } from '../utils/storage';
import { lessons } from '../data/lessons';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Title, Tooltip, Legend);

const Dashboard = () => {
  const progress = getProgress();
  const timeSpent = getTimeSpent();
  const badges = getBadges();

  const getDayProgress = (day) => {
    const dayProgress = progress[`day${day}`] || {};
    const completed = [
      dayProgress.theory,
      dayProgress.practical,
      dayProgress.homework?.length > 0,
      dayProgress.quiz
    ].filter(Boolean).length;
    return (completed / 4) * 100;
  };

  const getTotalStats = () => {
    let totalCompleted = 0;
    let totalTime = 0;
    
    lessons.forEach((_, index) => {
      const day = index + 1;
      totalCompleted += getDayProgress(day);
      totalTime += timeSpent[`day${day}`] || 0;
    });

    return {
      overallProgress: Math.round(totalCompleted / lessons.length),
      totalTimeHours: Math.round(totalTime / 3600),
      badgeCount: badges.length,
      completedDays: lessons.filter((_, index) => getDayProgress(index + 1) === 100).length
    };
  };

  const stats = getTotalStats();

  // Chart data
  const progressChartData = {
    labels: lessons.map((_, i) => `Day ${i + 1}`),
    datasets: [{
      label: 'Progress %',
      data: lessons.map((_, i) => getDayProgress(i + 1)),
      backgroundColor: 'rgba(14, 165, 164, 0.8)',
      borderColor: 'rgba(14, 165, 164, 1)',
      borderWidth: 2,
      borderRadius: 4,
    }]
  };

  const timeChartData = {
    labels: lessons.map((_, i) => `Day ${i + 1}`),
    datasets: [{
      label: 'Time Spent (minutes)',
      data: lessons.map((_, i) => Math.round((timeSpent[`day${i + 1}`] || 0) / 60)),
      borderColor: 'rgba(255, 183, 3, 1)',
      backgroundColor: 'rgba(255, 183, 3, 0.1)',
      fill: true,
      tension: 0.3,
    }]
  };

  const completionPieData = {
    labels: ['Completed', 'In Progress', 'Not Started'],
    datasets: [{
      data: [
        stats.completedDays,
        lessons.length - stats.completedDays - lessons.filter((_, i) => getDayProgress(i + 1) === 0).length,
        lessons.filter((_, i) => getDayProgress(i + 1) === 0).length
      ],
      backgroundColor: ['#10b981', '#f59e0b', '#6b7280'],
      borderWidth: 2,
      borderColor: '#ffffff'
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">
          Your Learning Dashboard
        </h1>
        <p className="text-gray-600 dark:text-slate-400">
          Track your progress through the 12-Day Web Development Bootcamp
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-slate-700"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-slate-400">Overall Progress</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{stats.overallProgress}%</p>
            </div>
            <div className="p-3 bg-brand-primary bg-opacity-10 rounded-lg">
              <Target className="text-brand-primary" size={24} />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-slate-700"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-slate-400">Time Invested</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{stats.totalTimeHours}h</p>
            </div>
            <div className="p-3 bg-brand-accent bg-opacity-10 rounded-lg">
              <Clock className="text-brand-accent" size={24} />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-slate-700"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-slate-400">Badges Earned</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{stats.badgeCount}</p>
            </div>
            <div className="p-3 bg-purple-500 bg-opacity-10 rounded-lg">
              <Trophy className="text-purple-500" size={24} />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-slate-700"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-slate-400">Days Completed</p>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{stats.completedDays}/12</p>
            </div>
            <div className="p-3 bg-green-500 bg-opacity-10 rounded-lg">
              <BookOpen className="text-green-500" size={24} />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-slate-700"
        >
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Progress by Day</h3>
          <div className="h-64">
            <Bar data={progressChartData} options={chartOptions} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-slate-700"
        >
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Time Spent by Day</h3>
          <div className="h-64">
            <Line data={timeChartData} options={chartOptions} />
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-slate-700"
        >
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Course Completion</h3>
          <div className="h-64">
            <Pie data={completionPieData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-slate-700"
        >
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Your Badges</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {badges.length > 0 ? badges.map((badge, index) => (
              <div key={index} className="flex flex-col items-center p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900 dark:to-yellow-800 rounded-lg">
                <Star className="text-yellow-500 mb-2" size={24} />
                <span className="text-sm font-medium text-center">{badge}</span>
              </div>
            )) : (
              <div className="col-span-full text-center text-gray-500 dark:text-slate-400 py-8">
                <Trophy size={48} className="mx-auto mb-4 opacity-50" />
                <p>Complete lessons to earn badges!</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;