import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FixerChat, FixerChatArray } from '@/types/fixer_slice';

const fixerInitialState: FixerChatArray = {
    fixer: null,
};

export const fixer_slice = createSlice({
  name: 'fixer',
  initialState: fixerInitialState,
  reducers: {
    setFixerData: (state, action: PayloadAction<FixerChat>) => {
      state.fixer = action.payload;
    },
    clearFixerData: state => {
      state.fixer = null;
    },
  },
});

export const {setFixerData, clearFixerData} = fixer_slice.actions;
export default fixer_slice.reducer;