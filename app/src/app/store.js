import { configureStore } from '@reduxjs/toolkit';
import { apiSlice } from '../api/apiSlice';
import uiReducer from './reducer';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});
