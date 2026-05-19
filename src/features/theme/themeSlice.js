import { createSlice } from '@reduxjs/toolkit';

const saved = localStorage.getItem('uh-theme');

const themeSlice = createSlice({
  name: 'theme',
  initialState: { dark: saved === 'dark' },
  reducers: {
    toggleDarkMode(state) {
      state.dark = !state.dark;
      localStorage.setItem('uh-theme', state.dark ? 'dark' : 'light');
    }
  }
});

export const { toggleDarkMode } = themeSlice.actions;
export default themeSlice.reducer;
