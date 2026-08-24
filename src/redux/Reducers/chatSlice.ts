// src/redux/Reducers/messagesSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface MessagesState {
  unreadCounts: Record<string, number>; // booking_id -> count
}

const initialState: MessagesState = {
  unreadCounts: {},
};

export const messagesSlice = createSlice({
  name: 'messages',
  initialState,
  reducers: {
    incrementUnreadCount: (state, action: PayloadAction<string>) => {
      const bookingId = action.payload;
      state.unreadCounts[bookingId] = (state.unreadCounts[bookingId] || 0) + 1;
    },
    clearUnreadCount: (state, action: PayloadAction<string>) => {
      const bookingId = action.payload;
      delete state.unreadCounts[bookingId];
    },
    setUnreadCounts: (state, action: PayloadAction<Record<string, number>>) => {
      state.unreadCounts = action.payload;
    },
    resetUnreadCounts: state => {
      state.unreadCounts = {};
    },
  },
});

export const {
  incrementUnreadCount,
  clearUnreadCount,
  setUnreadCounts,
  resetUnreadCounts,
} = messagesSlice.actions;

export default messagesSlice.reducer;