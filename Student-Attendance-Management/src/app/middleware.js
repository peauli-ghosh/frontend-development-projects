export const actionLogger = () => next => action => {
  if (import.meta.env.DEV) console.info(`[Attendly] ${action.type}`);
  return next(action);
};

export const persistenceMiddleware = store => next => action => {
  const result = next(action);
  if (action.type.startsWith('filters/')) {
    localStorage.setItem('attendly-filters', JSON.stringify(store.getState().filters));
  }
  if (action.type.startsWith('attendance/mark') || action.type.startsWith('attendance/update')) {
    localStorage.setItem('attendly-attendance-cache', JSON.stringify(store.getState().attendance.records));
  }
  return result;
};
