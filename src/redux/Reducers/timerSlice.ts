// redux/Reducers/timerSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface TimerState {
  [bookingId: string]: {
    endTime: number;        // absolute timestamp (ms)
    isExpired: boolean;
    originalDuration: number; // in minutes (for reference)
    lastUpdated: number;
  };
}

const initialState: TimerState = {};

export const timerSlice = createSlice({
  name: 'timer',
  initialState,
  reducers: {
    // ✅ Updated: now takes expiresAt (absolute time)
    startTimer: (
      state,
      action: PayloadAction<{ bookingId: string; expiresAt: number }>
    ) => {
      const { bookingId, expiresAt } = action.payload;
      const now = Date.now();
      const originalDuration = (expiresAt - now) / (60 * 1000); // in minutes

      state[bookingId] = {
        endTime: expiresAt,
        isExpired: false,
        originalDuration: Math.max(0, originalDuration),
        lastUpdated: now,
      };
    },

    stopTimer: (state, action: PayloadAction<string>) => {
      delete state[action.payload];
    },

    expireTimer: (state, action: PayloadAction<string>) => {
      const bookingId = action.payload;
      if (state[bookingId]) {
        state[bookingId].isExpired = true;
      }
    },

    // Optional: keep updateTimer if you need manual adjustments
    updateTimer: (
      state,
      action: PayloadAction<{ bookingId: string; endTime: number }>
    ) => {
      const { bookingId, endTime } = action.payload;
      if (state[bookingId]) {
        state[bookingId].endTime = endTime;
        state[bookingId].lastUpdated = Date.now();
      }
    },

    // Keep other reducers as needed...
  },
});

export const { startTimer, stopTimer, expireTimer, updateTimer } = timerSlice.actions;
export default timerSlice.reducer;