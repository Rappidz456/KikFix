import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import {
  getPaymentsData,
  savePaymentData,
} from '@/services/appServices/serviceCategory';
import { useToast } from '@/context/ToastContext';

interface Payment {
  id: number;
  name: string;
  last4: string;
  expiry_date: string;
}

const initialState = {
  payments: [] as any[],
  loading: false,
  error: null as string | null,
};

// ✅ Fetch payment(s) for a user
export const fetchPayments = createAsyncThunk(
  'payment/fetchPayments',
  async () => {
    try {
      const response = await getPaymentsData();
      console.log('✅ Fetched payment response:', response);

      // ✅ Convert single object to array for consistency
      if (response && typeof response === 'object') {
        return [response];
      }

      return [];
    } catch (error: any) {
      console.log('❌ fetchPayments error:', error);
    }
  },
);

// ✅ Save a new payment
export const addPayment = createAsyncThunk(
  'payment/addPayment',
  async (paymentData: any, { rejectWithValue }) => {
    const { showToast } = useToast();
    try {
      const response = await savePaymentData(paymentData);
      showToast('Card saved successfully!', 'success');
      return response?.data || response;
    } catch (error: any) {
      showToast('Failed to save card', 'error');
      return rejectWithValue(error.message);
    }
  },
);

export const paymentSlice = createSlice({
  name: 'payment',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchPayments.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPayments.fulfilled, (state, action) => {
        state.loading = false;
        state.payments = action.payload || [];
      })
      .addCase(fetchPayments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      .addCase(addPayment.pending, state => {
        state.loading = true;
      })
      .addCase(
        addPayment.fulfilled,
        (state, action: PayloadAction<Payment>) => {
          state.loading = false;
          state.payments.push(action.payload);
        },
      )
      .addCase(addPayment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default paymentSlice.reducer;
