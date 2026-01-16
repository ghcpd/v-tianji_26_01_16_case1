import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './TaskCard.css';

function TaskCard({ task }) {
  const getPriorityColor = (priority) => {
    const colors = {
      high: '#d32f2f',
      medium: '#ed6c02',
      low: '#2e7d32',
    };
    return colors[priority] || '#666';
  };

  const getStatusBadge = (status) => {
    const badges = {
      'pending': { text: 'Pending', class: 'status-pending' },
      'in-progress': { text: 'In Progress', class: 'status-in-progress' },
      'completed': { text: 'Completed', class: 'status-completed' },
    };
    return badges[status] || { text: status, class: '' };
  };

  const statusInfo = getStatusBadge(task.status);

  return (
    <Link to={`/task/${task.id}`} className="task-card">
      <div className="task-card-header">
        <h3>{task.title}</h3>
        <span
          className="priority-badge"
          style={{ backgroundColor: getPriorityColor(task.priority) }}
        >
          {task.priority}
        </span>
      </div>
      <p className="task-description">{task.description || 'No description'}</p>
      <div className="task-card-footer">
        <span className={`status-badge ${statusInfo.class}`}>
          {statusInfo.text}
        </span>
        {task.assigneeName && (
          <span className="assignee">Assigned to: {task.assigneeName}</span>
        )}
      </div>
    </Link>
  );
}

export default TaskCard;
