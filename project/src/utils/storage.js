// LocalStorage management for the bootcamp app

const STORAGE_KEYS = {
  PROGRESS: 'bootcamp_progress',
  CODE_DRAFTS: 'bootcamp_code_drafts',
  TIME_SPENT: 'bootcamp_time_spent',
  BADGES: 'bootcamp_badges',
  QUIZ_RESULTS: 'bootcamp_quiz_results',
  HOMEWORK: 'bootcamp_homework'
};

// Initialize storage with default values
export const initializeStorage = () => {
  Object.values(STORAGE_KEYS).forEach(key => {
    if (!localStorage.getItem(key)) {
      localStorage.setItem(key, JSON.stringify({}));
    }
  });
};

// Progress tracking
export const getProgress = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PROGRESS)) || {};
  } catch {
    return {};
  }
};

export const updateProgress = (day, section, completed) => {
  const progress = getProgress();
  if (!progress[`day${day}`]) {
    progress[`day${day}`] = {};
  }
  progress[`day${day}`][section] = completed;
  localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
};

// Code drafts
export const getCodeDraft = (day) => {
  try {
    const drafts = JSON.parse(localStorage.getItem(STORAGE_KEYS.CODE_DRAFTS)) || {};
    return drafts[`day${day}`];
  } catch {
    return null;
  }
};

export const saveCodeDraft = (day, files) => {
  try {
    const drafts = JSON.parse(localStorage.getItem(STORAGE_KEYS.CODE_DRAFTS)) || {};
    drafts[`day${day}`] = files;
    localStorage.setItem(STORAGE_KEYS.CODE_DRAFTS, JSON.stringify(drafts));
  } catch (error) {
    console.error('Error saving code draft:', error);
  }
};

// Time tracking
export const getTimeSpent = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.TIME_SPENT)) || {};
  } catch {
    return {};
  }
};

export const updateTimeSpent = (day, seconds) => {
  try {
    const timeSpent = getTimeSpent();
    timeSpent[`day${day}`] = (timeSpent[`day${day}`] || 0) + seconds;
    localStorage.setItem(STORAGE_KEYS.TIME_SPENT, JSON.stringify(timeSpent));
  } catch (error) {
    console.error('Error updating time spent:', error);
  }
};

// Badges
export const getBadges = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.BADGES)) || [];
  } catch {
    return [];
  }
};

export const addBadge = (badge) => {
  try {
    const badges = getBadges();
    if (!badges.includes(badge)) {
      badges.push(badge);
      localStorage.setItem(STORAGE_KEYS.BADGES, JSON.stringify(badges));
    }
  } catch (error) {
    console.error('Error adding badge:', error);
  }
};

// Quiz results
export const getQuizResult = (day) => {
  try {
    const results = JSON.parse(localStorage.getItem(STORAGE_KEYS.QUIZ_RESULTS)) || {};
    return results[`day${day}`];
  } catch {
    return null;
  }
};

export const saveQuizResult = (day, result) => {
  try {
    const results = JSON.parse(localStorage.getItem(STORAGE_KEYS.QUIZ_RESULTS)) || {};
    results[`day${day}`] = result;
    localStorage.setItem(STORAGE_KEYS.QUIZ_RESULTS, JSON.stringify(results));
  } catch (error) {
    console.error('Error saving quiz result:', error);
  }
};

// Homework
export const getHomework = (day) => {
  try {
    const homework = JSON.parse(localStorage.getItem(STORAGE_KEYS.HOMEWORK)) || {};
    return homework[`day${day}`] || [];
  } catch {
    return [];
  }
};

export const updateHomework = (day, completedTasks) => {
  try {
    const homework = JSON.parse(localStorage.getItem(STORAGE_KEYS.HOMEWORK)) || {};
    homework[`day${day}`] = completedTasks;
    localStorage.setItem(STORAGE_KEYS.HOMEWORK, JSON.stringify(homework));
  } catch (error) {
    console.error('Error updating homework:', error);
  }
};

// Initialize progress with default structure
export const initializeProgress = () => {
  initializeStorage();
  const progress = getProgress();
  
  // Initialize each day if not exists
  for (let i = 1; i <= 12; i++) {
    if (!progress[`day${i}`]) {
      progress[`day${i}`] = {
        theory: false,
        practical: false,
        homework: [],
        quiz: false
      };
    }
  }
  
  localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
};

// Export all data for backup
export const exportAllData = () => {
  const data = {};
  Object.entries(STORAGE_KEYS).forEach(([key, storageKey]) => {
    try {
      data[key] = JSON.parse(localStorage.getItem(storageKey)) || {};
    } catch {
      data[key] = {};
    }
  });
  return data;
};

// Import data from backup
export const importAllData = (data) => {
  Object.entries(STORAGE_KEYS).forEach(([key, storageKey]) => {
    if (data[key]) {
      localStorage.setItem(storageKey, JSON.stringify(data[key]));
    }
  });
};