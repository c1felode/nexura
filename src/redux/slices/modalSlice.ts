import { createSlice } from '@reduxjs/toolkit';
import type { RootState } from '@/redux/store';

export interface ModalState {
  isAcademyOpen: boolean;
  modalId: number | null
}

const initialState: ModalState = {
  isAcademyOpen: false,
  modalId: null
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
    },
    setModalId: (state, action: {payload: number}) => {
      state.modalId = action.payload
    }
  },

});


export const selectIsAcademyOpen = (state: RootState) => state.modal.isAcademyOpen;
export const selectModalId = (state: RootState) => state.modal.modalId
export const { openAcademy, closeAcademy, setModalId } = modalSlice.actions;
export default modalSlice.reducer;
