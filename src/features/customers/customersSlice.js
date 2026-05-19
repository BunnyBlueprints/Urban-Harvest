import { createSlice } from '@reduxjs/toolkit';
import seed from '../../data/customers';

const initialState = {
  items: seed,
  search: ''
};

const customersSlice = createSlice({
  name: 'customers',
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
    },
    removeCustomer(state, action) {
      state.items = state.items.filter((c) => c.id !== action.payload);
    }
  }
});

export const { setSearch, removeCustomer } = customersSlice.actions;
export default customersSlice.reducer;
