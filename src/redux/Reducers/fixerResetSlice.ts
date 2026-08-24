import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface DeclinedFixer {
  booking_id: number;
  fixer_id: number;
}

interface FixerState {
  declinedFixers: DeclinedFixer[];
}

const initialState: FixerState = {
  declinedFixers: [],
};

export const fixerReset_slice = createSlice({
  name: 'fixer_reset',
  initialState,
  reducers: {
    addDeclinedFixer: (
      state,
      action: PayloadAction<{ booking_id: number; fixer_id: number }>,
    ) => {
      const exists = state.declinedFixers.some(
        f =>
          f.booking_id === action.payload.booking_id &&
          f.fixer_id === action.payload.fixer_id,
      );
      if (!exists) {
        state.declinedFixers.push(action.payload);
      }
    },
    removeDeclinedFixer: (
      state,
      action: PayloadAction<{ booking_id: number; fixer_id: number }>,
    ) => {
      state.declinedFixers = state.declinedFixers.filter(
        f =>
          !(
            f.booking_id === action.payload.booking_id &&
            f.fixer_id === action.payload.fixer_id
          ),
      );
    },
    resetDeclinedFixers: state => {
      state.declinedFixers = [];
    },
  },
});

export const { addDeclinedFixer, removeDeclinedFixer, resetDeclinedFixers } =
  fixerReset_slice.actions;

export default fixerReset_slice.reducer;