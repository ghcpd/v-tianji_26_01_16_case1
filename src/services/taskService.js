import axios from 'axios';
import _ from 'lodash';
import { API_BASE_URL } from '../store/config';

class TaskService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async getAllTasks() {
    const response = await axios.get(`${this.baseURL}/api/tasks`);
    return response.data;
  }

  async getTaskById(id) {
    const response = await axios.get(`${this.baseURL}/api/tasks/${id}`);
    return response.data;
  }

  async createTask(taskData) {
    const response = await axios.post(`${this.baseURL}/api/tasks`, taskData);
    return response.data;
  }

  async updateTask(id, taskData) {
    const response = await axios.put(`${this.baseURL}/api/tasks/${id}`, taskData);
    return response.data;
  }

  async deleteTask(id) {
    const response = await axios.delete(`${this.baseURL}/api/tasks/${id}`);
    return response.data;
  }

  filterTasks(tasks, filters) {
    return _.filter(tasks, task => {
      if (filters.status && task.status !== filters.status) return false;
      if (filters.priority && task.priority !== filters.priority) return false;
      if (filters.assignee && task.assigneeId !== filters.assignee) return false;
      return true;
    });
  }
}

export default new TaskService();
