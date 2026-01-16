const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export async function fetchTasks() {
  const response = await fetch(`${API_BASE}/api/tasks`);
  if (!response.ok) {
    throw new Error('Failed to fetch tasks');
  }
  return response.json();
}

export async function fetchTaskById(id) {
  const response = await fetch(`${API_BASE}/api/tasks/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch task');
  }
  return response.json();
}

export async function updateTask(id, data) {
  const response = await fetch(`${API_BASE}/api/tasks/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error('Failed to update task');
  }
  return response.json();
}
