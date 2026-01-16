import React, { useState, useEffect } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import { API_BASE_URL } from '../../store/config';
import { format } from 'date-fns';

function TaskDetail() {
  const { id } = useParams();
  const history = useHistory();
  const dispatch = useDispatch();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    loadTask();
  }, [id]);

  const loadTask = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/tasks/${id}`);
      setTask(response.data);
      setFormData(response.data);
    } catch (error) {
      console.error('Failed to load task:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      await axios.put(`${API_BASE_URL}/api/tasks/${id}`, formData);
      dispatch({ type: 'UPDATE_TASK', payload: formData });
      setTask(formData);
      setEditMode(false);
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!task) return <div>Task not found</div>;

  return (
    <div style={{ padding: '24px', maxWidth: '800px' }}>
      <button onClick={() => history.goBack()} style={{ marginBottom: '16px' }}>
        ← Back
      </button>
      {!editMode ? (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
            <h1>{task.title}</h1>
            <button onClick={() => setEditMode(true)}>Edit</button>
          </div>
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px' }}>
            <p><strong>Status:</strong> {task.status}</p>
            <p><strong>Priority:</strong> {task.priority}</p>
            <p><strong>Description:</strong> {task.description || 'No description'}</p>
            <p><strong>Due Date:</strong> {task.dueDate ? format(new Date(task.dueDate), 'PPP') : 'Not set'}</p>
            <p><strong>Assignee:</strong> {task.assigneeName || 'Unassigned'}</p>
          </div>
        </div>
      ) : (
        <div>
          <h2>Edit Task</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
            <input
              value={formData.title || ''}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Title"
            />
            <textarea
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Description"
              rows="5"
            />
            <select
              value={formData.status || ''}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={handleSave}>Save</button>
              <button onClick={() => { setEditMode(false); setFormData(task); }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TaskDetail;
