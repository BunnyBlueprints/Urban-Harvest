import { createSlice } from '@reduxjs/toolkit';
import seed from '../../data/products';

const initialState = {
  items: seed,
  filter: 'All',
  search: ''
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct(state, action) {
      const next = {
        id: `P-${1000 + state.items.length + Math.floor(Math.random() * 900)}`,
        stock: 50,
        category: 'Vegetables',
        image: '',
        ...action.payload
      };
      state.items.unshift(next);
    },
    removeProduct(state, action) {
      state.items = state.items.filter((p) => p.id !== action.payload);
    },
    setFilter(state, action) {
      state.filter = action.payload;
    },
    setSearch(state, action) {
      state.search = action.payload;
    }
  }
});

export const { addProduct, removeProduct, setFilter, setSearch } = productsSlice.actions;
export default productsSlice.reducer;
