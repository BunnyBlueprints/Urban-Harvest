import { createSlice } from '@reduxjs/toolkit';
import seed from '../../data/orders';

const initialState = {
  items: seed,
  statusFilter: 'All'
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    updateOrderStatus(state, action) {
      const { id, status } = action.payload;
      const order = state.items.find((o) => o.id === id);
      if (order) order.status = status;
    },
    setStatusFilter(state, action) {
      state.statusFilter = action.payload;
    }
  }
});

export const { updateOrderStatus, setStatusFilter } = ordersSlice.actions;
export default ordersSlice.reducer;
