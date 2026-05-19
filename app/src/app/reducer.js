import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    density: 'sparse',
    cardLayout: 'metadata',
    sort: 'date added',
    uploadModalOpen: false,
  },
  reducers: {
    setDensity(state, action) { state.density = action.payload; },
    setCardLayout(state, action) { state.cardLayout = action.payload; },
    setSort(state, action) { state.sort = action.payload; },
    openUploadModal(state) { state.uploadModalOpen = true; },
    closeUploadModal(state) { state.uploadModalOpen = false; },
  },
});

export const {
  setDensity, setCardLayout, setSort,
  openUploadModal, closeUploadModal,
} = uiSlice.actions;

export default uiSlice.reducer;
