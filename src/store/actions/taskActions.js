import axios from 'axios';
import { API_BASE_URL } from '../config';
// Alternative: Could use taskService instead of direct axios calls
// Some actions use axios, others use taskService - inconsistency to discuss

export const fetchTasks = () => {
  return async (dispatch) => {
    dispatch({ type: 'FETCH_TASKS_START' });
    try {
      const response = await axios.get(`${API_BASE_URL}/api/tasks`);
      dispatch({ type: 'FETCH_TASKS_SUCCESS', payload: response.data });
    } catch (error) {
      dispatch({ type: 'FETCH_TASKS_FAILURE', payload: error.message });
    }
  };
};

export const updateTask = (id, updates) => {
  return async (dispatch) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/api/tasks/${id}`, updates);
      dispatch({ type: 'UPDATE_TASK', payload: response.data });
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };
};
