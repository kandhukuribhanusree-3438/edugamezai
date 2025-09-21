import React from 'react';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import Dashboard from './components/dashboard/Dashboard';
import LearningModules from './components/learning/LearningModules';
import Quiz from './components/learning/Quiz';
import ARChallenge from './components/learning/ARChallenge';
import EcoMission from './components/learning/EcoMission';
import Leaderboard from './components/rewards/Leaderboard';
import Badges from './components/rewards/Badges';
import ProgressTracker from './components/progress/ProgressTracker';
import PerformanceChart from './components/progress/PerformanceChart';
import TeacherDashboard from './components/dashboard/TeacherDashboard';
import ParentDashboard from './components/dashboard/ParentDashboard';

const routes = [
  {
    path: '/',
    element: Dashboard,
    private: true,
  },
  {
    path: '/login',
    element: Login,
    private: false,
  },
  {
    path: '/signup',
    element: Signup,
    private: false,
  },
  {
    path: '/dashboard',
    element: Dashboard,
    private: true,
  },
  {
    path: '/learning/module/:moduleId',
    element: LearningModules,
    private: true,
  },
  {
    path: '/learning/quiz/:quizId',
    element: Quiz,
    private: true,
  },
  {
    path: '/learning/ar/:challengeId',
    element: ARChallenge,
    private: true,
  },
  {
    path: '/learning/eco/:missionId',
    element: EcoMission,
    private: true,
  },
  {
    path: '/rewards/leaderboard',
    element: Leaderboard,
    private: true,
  },
  {
    path: '/rewards/badges',
    element: Badges,
    private: true,
  },
  {
    path: '/progress',
    element: ProgressTracker,
    private: true,
  },
  {
    path: '/progress/performance',
    element: PerformanceChart,
    private: true,
  },
  {
    path: '/teacher/dashboard',
    element: TeacherDashboard,
    private: true,
  },
  {
    path: '/parent/dashboard',
    element: ParentDashboard,
    private: true,
  },
];

export default routes;