// This is the old version of TaskList, kept for reference
// TODO: Remove after migration is complete
// Some components still reference this, need to check before deleting

import React, { Component } from 'react';
import axios from 'axios';

class TaskListOld extends Component {
  constructor(props) {
    super(props);
    this.state = {
      tasks: [],
      loading: true,
    };
  }

  async componentDidMount() {
    try {
      const response = await axios.get('http://localhost:8000/api/tasks');
      this.setState({ tasks: response.data, loading: false });
    } catch (error) {
      console.error(error);
      this.setState({ loading: false });
    }
  }

  render() {
    if (this.state.loading) {
      return <div>Loading...</div>;
    }

    return (
      <div>
        <h1>Tasks</h1>
        <ul>
          {this.state.tasks.map(task => (
            <li key={task.id}>{task.title}</li>
          ))}
        </ul>
      </div>
    );
  }
}

export default TaskListOld;
