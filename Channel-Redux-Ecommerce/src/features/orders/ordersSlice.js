import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { loadOrders } from '../../app/storage';

export const submitOrder = createAsyncThunk(
  'orders/submitOrder',
  async (order, { rejectWithValue }) => {
    await new Promise(resolve => setTimeout(resolve, 650));
    if (!order.items?.length) return rejectWithValue('Your cart is empty.');
    return {
      ...order,
      id: `CAP-${Date.now().toString().slice(-8)}`,
      placedAt: new Date().toISOString(),
      status: 'Confirmed'
    };
  }
);

const ordersSlice = createSlice({
  name: 'orders',
  initialState: { items: loadOrders(), status: 'idle', error: null, latestOrder: null },
  reducers: { clearLatestOrder(state) { state.latestOrder = null; } },
  extraReducers: builder => {
    builder
      .addCase(submitOrder.pending, state => { state.status = 'loading'; state.error = null; })
      .addCase(submitOrder.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.latestOrder = action.payload;
        state.items.unshift(action.payload);
      })
      .addCase(submitOrder.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error.message;
      });
  }
});

export const { clearLatestOrder } = ordersSlice.actions;
export default ordersSlice.reducer;
export const selectOrders = state => state.orders.items;
