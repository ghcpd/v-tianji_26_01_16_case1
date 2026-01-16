import { useState, useEffect } from 'react';
import { fetchTaskById } from '../utils/api';

export function useTask(taskId) {
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!taskId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    fetchTaskById(taskId)
      .then(data => {
        setTask(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [taskId]);

  return { task, loading, error };
}
