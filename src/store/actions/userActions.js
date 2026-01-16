import axios from 'axios';
import { API_BASE_URL } from '../config';

export const fetchUserProfile = () => {
  return async (dispatch) => {
    dispatch({ type: 'FETCH_USER_START' });
    try {
      const response = await axios.get(`${API_BASE_URL}/api/user/profile`);
      dispatch({ type: 'FETCH_USER_SUCCESS', payload: response.data });
    } catch (error) {
      dispatch({ type: 'FETCH_USER_FAILURE', payload: error.message });
    }
  };
};
