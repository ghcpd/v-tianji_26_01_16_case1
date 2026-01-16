import React, { Component } from 'react';
import { connect } from 'react-redux';
import axios from 'axios';
import { API_BASE_URL } from '../../store/config';
import TaskCard from '../../components/TaskCard/TaskCard';
import FilterBar from '../../components/FilterBar/FilterBar';
import styles from './TaskList.module.css';

class TaskList extends Component {
  state = {
    loading: false,
    error: null,
  };

  componentDidMount() {
    this.loadTasks();
  }

  loadTasks = async () => {
    this.setState({ loading: true, error: null });
    try {
      const response = await axios.get(`${API_BASE_URL}/api/tasks`);
      this.props.dispatch({ type: 'FETCH_TASKS_SUCCESS', payload: response.data });
    } catch (error) {
      this.setState({ error: error.message });
    } finally {
      this.setState({ loading: false });
    }
  };

  applyFilters = (tasks) => {
    const { filters } = this.props;
    return tasks.filter(task => {
      if (filters.status !== 'all' && task.status !== filters.status) return false;
      if (filters.priority !== 'all' && task.priority !== filters.priority) return false;
      if (filters.assignee !== 'all' && task.assigneeId !== filters.assignee) return false;
      return true;
    });
  };

  render() {
    const { tasks, filters } = this.props;
    const { loading, error } = this.state;
    const filteredTasks = this.applyFilters(tasks);

    if (loading) return <div className={styles.loading}>Loading tasks...</div>;
    if (error) return <div className={styles.error}>Error: {error}</div>;

    return (
      <div className={styles.taskList}>
        <div className={styles.header}>
          <h1>Tasks</h1>
          <FilterBar />
        </div>
        <div className={styles.list}>
          {filteredTasks.length === 0 ? (
            <p className={styles.empty}>No tasks found</p>
          ) : (
            filteredTasks.map(task => (
              <TaskCard key={task.id} task={task} />
            ))
          )}
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => ({
  tasks: state.tasks.items,
  filters: state.tasks.filters,
});

export default connect(mapStateToProps)(TaskList);
