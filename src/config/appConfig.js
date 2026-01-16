// Application configuration
// Note: Some config is in store/config.js, some here
// Consider consolidating configuration files

export const APP_NAME = 'TaskFlow';
export const APP_VERSION = '2.3.1';

export const TASK_STATUSES = ['pending', 'in-progress', 'completed'];
export const TASK_PRIORITIES = ['low', 'medium', 'high'];

export const API_ENDPOINTS = {
  TASKS: '/api/tasks',
  USERS: '/api/users',
  PROJECTS: '/api/projects',
};

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
};
