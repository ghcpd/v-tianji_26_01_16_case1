const initialState = null;

export default function notificationReducer(state = initialState, action) {
  switch (action.type) {
    case 'SHOW_NOTIFICATION':
      return action.payload;
    case 'HIDE_NOTIFICATION':
      return null;
    default:
      return state;
  }
}
