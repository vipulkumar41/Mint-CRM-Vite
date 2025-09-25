import { configureStore } from '@reduxjs/toolkit';
import logger from 'redux-logger';

import breadcrumbReducer from '@/redux/slices/breadcrumSlice';

const middleware = (getDefaultMiddleware) => {
  const middlewares = getDefaultMiddleware();

  if (process.env.NODE_ENV !== 'production') {
    middlewares.push(logger);
  }

  return middlewares;
};

export const store = configureStore({
  middleware,
  reducer: {
    breadcrumb: breadcrumbReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
