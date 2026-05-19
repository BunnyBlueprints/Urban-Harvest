import { createSlice } from '@reduxjs/toolkit';
import { loginSuccess } from '../auth/authSlice';

function deriveFromEmail(email) {
  const local = email.split('@')[0];
  const parts = local.split(/[._-]/).filter(Boolean);
  const name = parts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ') || 'Admin';
  const avatar = `https://ui-avatars.com/api/?name=${name.replace(/\s+/g, '+')}&background=006948&color=fff`;
  return { name, email, avatar };
}

const initialState = {
  name: 'Admin',
  role: 'Store Manager',
  email: '',
  avatar: 'https://ui-avatars.com/api/?name=Admin&background=006948&color=fff'
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateProfile(state, action) {
      const { name, role, email } = action.payload;
      if (name) state.name = name;
      if (role) state.role = role;
      if (email) state.email = email;
      state.avatar = `https://ui-avatars.com/api/?name=${(name || state.name).replace(/\s+/g, '+')}&background=006948&color=fff`;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(loginSuccess, (state, action) => {
      const derived = deriveFromEmail(action.payload);
      state.name = derived.name;
      state.email = derived.email;
      state.avatar = derived.avatar;
      state.role = 'Store Manager';
    });
  }
});

export const { updateProfile } = userSlice.actions;
export default userSlice.reducer;
