import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Customer, CustomerArray } from '@/types/customer';

const customerInitialState: CustomerArray = {
    customer: null,
};

export const customer_slice = createSlice({
  name: 'fixer',
  initialState: customerInitialState,
  reducers: {
    setCustomerData: (state, action: PayloadAction<Customer>) => {
      state.customer = action.payload;
    },
    clearCustomerData: state => {
      state.customer = null;
    },
  },
});

export const {setCustomerData, clearCustomerData} = customer_slice.actions;
export default customer_slice.reducer;