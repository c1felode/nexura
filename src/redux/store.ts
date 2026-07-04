import { configureStore } from '@reduxjs/toolkit';
import { modalSlice } from './slices/modalSlice';
// import counterReducer from './features/counterSlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      // counter: counterReducer,
      modal: modalSlice.reducer,
    },
  });
};

// Типизация фабрики, стейта и диспетчера
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
