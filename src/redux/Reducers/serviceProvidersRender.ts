import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ServiceProvidersBoolean {
  service_providers: boolean;
}

const initialState: ServiceProvidersBoolean = {
  service_providers: false,
};

export const providers_slice = createSlice({
  name: 'service_providers',
  initialState: initialState,
  reducers: {
    setServiceProvider: (state, action) => {
      state.service_providers = action.payload;
    },
  },
});

export const { setServiceProvider } = providers_slice.actions;
export default providers_slice.reducer;
