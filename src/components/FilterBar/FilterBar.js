import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

function FilterBar() {
  const dispatch = useDispatch();
  const filters = useSelector(state => state.tasks.filters);

  const handleFilterChange = (key, value) => {
    dispatch({ type: 'SET_FILTER', payload: { key, value } });
  };

  return (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
      <label>
        Status:
        <select
          value={filters.status}
          onChange={(e) => handleFilterChange('status', e.target.value)}
          style={{ marginLeft: '8px', padding: '4px 8px' }}
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </label>
      <label>
        Priority:
        <select
          value={filters.priority}
          onChange={(e) => handleFilterChange('priority', e.target.value)}
          style={{ marginLeft: '8px', padding: '4px 8px' }}
        >
          <option value="all">All</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </label>
    </div>
  );
}

export default FilterBar;
