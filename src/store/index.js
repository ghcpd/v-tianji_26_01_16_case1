import { createStore, applyMiddleware, combineReducers } from 'redux';
import thunk from 'redux-thunk';
import userReducer from './reducers/userReducer';
import taskReducer from './reducers/taskReducer';
import projectReducer from './reducers/projectReducer';

const rootReducer = combineReducers({
  user: userReducer,
  tasks: taskReducer,
  projects: projectReducer,
});

const store = createStore(
  rootReducer,
  applyMiddleware(thunk)
);

export default store;
