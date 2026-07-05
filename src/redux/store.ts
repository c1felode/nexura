import { configureStore } from '@reduxjs/toolkit';
import { modalSlice } from './slices/modalSlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      modal: modalSlice.reducer,
    },
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
