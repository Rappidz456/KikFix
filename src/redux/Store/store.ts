import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { user_Slice } from '../Reducers/userSlice';
import { error_Slice } from '../Reducers/errorslice';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { user_Reg } from '../Reducers/regSlice';
import { booking_Slice } from '../Reducers/bookingSlice';
import { email_Slice } from '../Reducers/resetSlice';
import { step_slice } from '../Reducers/stepSlice';
import { unread_Slice } from '../Reducers/unreadSlice';
import { fixer_slice } from '../Reducers/fixerSlice';
import { customer_slice } from '../Reducers/customSlice';
import { messagesSlice } from '../Reducers/chatSlice';
import { statusSlice } from '../Reducers/statusSlice';
import { timerSlice } from '../Reducers/timerSlice';
import { paymentSlice } from '../Reducers/PaymentSlice';
import { fixerReset_slice } from '../Reducers/fixerResetSlice';
import { providers_slice } from '../Reducers/serviceProvidersRender';

const appReducer = combineReducers({
  user: user_Slice.reducer,
  error: error_Slice.reducer,
  user_reg: user_Reg.reducer,
  booking: booking_Slice.reducer,
  email: email_Slice.reducer,
  step: step_slice.reducer,
  unread: unread_Slice.reducer,
  fixer: fixer_slice.reducer,
  customer: customer_slice.reducer,
  messages: messagesSlice.reducer,
  status: statusSlice.reducer,
  timer: timerSlice.reducer,
  payment: paymentSlice.reducer,
  fixer_reset: fixerReset_slice.reducer,
  providers_slice: providers_slice.reducer,
});

// ✅ Custom reset logic
const rootReducer = (state: any, action: any) => {
  if (action.type === 'RESET_BOOKING_FLOW') {
    return appReducer(
      {
        ...state,
        booking: undefined,
        step: undefined,
        timer: undefined,
        payment: undefined,
        status: undefined,
        messages: undefined,
      },
      action,
    );
  }

  return appReducer(state, action);
};

// ✅ Persist only important login/user slices
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['user', 'user_reg', 'unread', 'fixer', 'customer', 'fixer_reset'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const Store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(Store);

export type RootSate = ReturnType<typeof Store.getState>;
export type AppDispatch = typeof Store.dispatch;
