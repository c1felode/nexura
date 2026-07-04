import { createSlice } from '@reduxjs/toolkit';
import type { RootState } from '@/redux/store';

// 1. Описываем тип для состояния
export interface ModalState {
  isAcademyOpen: boolean;
}

const initialState: ModalState = {
  isAcademyOpen: false,
};

export const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    openAcademy: (state) => {
      state.isAcademyOpen = true;
    },
    closeAcademy: (state) => {
      state.isAcademyOpen = false;
    }
  },

});


export const selectIsAcademyOpen = (state: RootState) => state.modal.isAcademyOpen;
export const { openAcademy, closeAcademy } = modalSlice.actions;
export default modalSlice.reducer;
