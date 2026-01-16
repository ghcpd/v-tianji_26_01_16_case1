const initialState = {
  items: [],
  selectedTask: null,
  filters: {
    status: 'all',
    priority: 'all',
    assignee: 'all',
  },
  loading: false,
};

const taskReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_TASKS_START':
      return { ...state, loading: true };
    case 'FETCH_TASKS_SUCCESS':
      return { ...state, items: action.payload, loading: false };
    case 'FETCH_TASKS_FAILURE':
      return { ...state, loading: false };
    case 'SET_SELECTED_TASK':
      return { ...state, selectedTask: action.payload };
    case 'UPDATE_TASK':
      return {
        ...state,
        items: state.items.map(task =>
          task.id === action.payload.id ? { ...task, ...action.payload } : task
        ),
      };
    case 'SET_FILTER':
      return {
        ...state,
        filters: { ...state.filters, [action.payload.key]: action.payload.value },
      };
    default:
      return state;
  }
};

export default taskReducer;
