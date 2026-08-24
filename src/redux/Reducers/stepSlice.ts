import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface StepProps {
  steps: number;
}

interface ErrorObject {
  step: StepProps | null;
}

const stepState: ErrorObject = {
  step: null,
};

export const step_slice = createSlice({
  name: 'step',
  initialState: stepState,
  reducers: {
    setStep: (state, action: PayloadAction<StepProps>) => {
      state.step = action.payload;
    },
    clearDataStep: state => {
      state.step = null;
    },
  },
});

export const { setStep, clearDataStep } = step_slice.actions;

export default step_slice.reducer;
