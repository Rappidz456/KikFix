// redux/Reducers/statusSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type FixerStatus =
  | 'fixer_accepted'
  | 'fixer_rejected'
  | 'Fixer Not Responded'
  | 'fixer_start'
  | 'fixer_arrived'
  | 'in_progress'
  | 'fixer_done'
  | null;

interface StatusState {
  bookingId: string | null;
  status: FixerStatus;
}

const initialState: StatusState = {
  bookingId: null,
  status: null,
};

export const statusSlice = createSlice({
  name: 'status',
  initialState,
  reducers: {
    setStatus: (
      state,
      action: PayloadAction<{ bookingId: string; status: FixerStatus }>,
    ) => {
      state.bookingId = action.payload.bookingId;
      state.status = action.payload.status;
    },
    resetStatus: state => {
      state.bookingId = null;
      state.status = null;
    },
  },
});

export const { setStatus, resetStatus } = statusSlice.actions;

export default statusSlice.reducer;
