// Redux middleware for logging
// Currently not used, but kept for future debugging
// TODO: Decide if we want to keep this or remove it

const logger = store => next => action => {
  if (process.env.NODE_ENV === 'development') {
    console.log('Dispatching:', action);
    const result = next(action);
    console.log('Next state:', store.getState());
    return result;
  }
  return next(action);
};

export default logger;
