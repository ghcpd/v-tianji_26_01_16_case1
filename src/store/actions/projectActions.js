// Project actions
// Note: Some project-related logic is in components directly
// Consider: Should all project operations go through Redux?

import axios from 'axios';
import { API_BASE_URL } from '../config';

export const setCurrentProject = (project) => ({
  type: 'SET_CURRENT_PROJECT',
  payload: project,
});

export const loadProjects = () => {
  return async (dispatch) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/projects`);
      dispatch({ type: 'LOAD_PROJECTS', payload: response.data });
    } catch (error) {
      console.error('Failed to load projects:', error);
    }
  };
};
