import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authService = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  signup: (userData) => api.post('/auth/signup', userData),
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get('/auth/me'),
};

// Learning Modules API
export const moduleService = {
  getRecommendedModules: () => api.get('/modules/recommended'),
  getModule: (moduleId) => api.get(`/modules/${moduleId}`),
  getQuiz: (quizId) => api.get(`/quizzes/${quizId}`),
  submitQuiz: (quizId, answers) => api.post(`/quizzes/${quizId}/submit`, { answers }),
  getARChallenge: (challengeId) => api.get(`/ar-challenges/${challengeId}`),
  completeARChallenge: (challengeId, data) => api.post(`/ar-challenges/${challengeId}/complete`, data),
  getEcoMission: (missionId) => api.get(`/eco-missions/${missionId}`),
  completeEcoMission: (missionId, data) => api.post(`/eco-missions/${missionId}/complete`, data),
};

// Rewards API
export const rewardService = {
  getLeaderboard: () => api.get('/rewards/leaderboard'),
  getUserBadges: () => api.get('/rewards/badges'),
  getUserPoints: () => api.get('/rewards/points'),
};

// Progress API
export const progressService = {
  getUserStats: () => api.get('/progress/stats'),
  getUserProgress: () => api.get('/progress'),
  getActivityHistory: () => api.get('/progress/history'),
};

// Teacher/Parent API
export const insightsService = {
  getStudentPerformance: (studentId) => api.get(`/insights/students/${studentId}`),
  getClassPerformance: (classId) => api.get(`/insights/classes/${classId}`),
  getEcoImpactStats: () => api.get('/insights/eco-impact'),
};

// Export all services
export const apiService = {
  ...authService,
  ...moduleService,
  ...rewardService,
  ...progressService,
  ...insightsService,
};

export default api;