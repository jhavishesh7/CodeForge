import React from 'react';
import { BarChart } from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import { getProgress, getTimeSpent } from '../../utils/storage';

const ProgressChart = ({ day }) => {
  const progress = getProgress();
  const timeSpent = getTimeSpent();

  const dayProgress = progress[`day${day}`] || {};
  const dayTime = Math.round((timeSpent[`day${day}`] || 0) / 60); // minutes

  const data = {
    labels: ['Theory', 'Practice', 'Homework', 'Quiz'],
    datasets: [{
      label: 'Completion',
      data: [
        dayProgress.theory ? 100 : 0,
        dayProgress.practical ? 100 : 0,
        dayProgress.homework?.length > 0 ? 100 : 0,
        dayProgress.quiz ? 100 : 0
      ],
      backgroundColor: [
        dayProgress.theory ? '#10b981' : '#e5e7eb',
        dayProgress.practical ? '#10b981' : '#e5e7eb',
        dayProgress.homework?.length > 0 ? '#10b981' : '#e5e7eb',
        dayProgress.quiz ? '#10b981' : '#e5e7eb'
      ],
      borderRadius: 4,
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: function(value) {
            return value + '%';
          }
        }
      },
      x: {
        ticks: {
          maxRotation: 45,
          minRotation: 45
        }
      }
    },
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-800 dark:text-white flex items-center">
          <BarChart size={18} className="mr-2" />
          Day Progress
        </h3>
        <span className="text-sm text-gray-600 dark:text-slate-400">
          {dayTime}m spent
        </span>
      </div>
      
      <div style={{ height: '200px' }}>
        <Bar data={data} options={options} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
        <div className="text-center p-2 bg-gray-50 dark:bg-slate-700 rounded">
          <div className="font-medium text-slate-800 dark:text-white">
            {Object.values(dayProgress).filter(Boolean).length}/4
          </div>
          <div className="text-gray-600 dark:text-slate-400">Completed</div>
        </div>
        <div className="text-center p-2 bg-gray-50 dark:bg-slate-700 rounded">
          <div className="font-medium text-slate-800 dark:text-white">{dayTime}m</div>
          <div className="text-gray-600 dark:text-slate-400">Time Spent</div>
        </div>
      </div>
    </div>
  );
};

export default ProgressChart;