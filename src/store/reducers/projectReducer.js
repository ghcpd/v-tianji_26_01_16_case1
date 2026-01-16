const initialState = {
  currentProject: null,
  list: [],
  members: [],
};

export default function projectReducer(state = initialState, action) {
  switch (action.type) {
    case 'SET_CURRENT_PROJECT':
      return { ...state, currentProject: action.payload };
    case 'LOAD_PROJECTS':
      return { ...state, list: action.payload };
    case 'UPDATE_PROJECT_MEMBERS':
      return { ...state, members: action.payload };
    default:
      return state;
  }
}
