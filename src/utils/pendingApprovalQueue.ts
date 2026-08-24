import AsyncStorage from '@react-native-async-storage/async-storage';
import { customer_accept_completion } from '@/services/appServices/serviceCategory';

export async function getPendingApprovals() {
  const stored = await AsyncStorage.getItem('PENDING_APPROVALS');
  return stored ? JSON.parse(stored) : [];
}

export async function removeApproval(bookingId: string) {
  let arr = await getPendingApprovals();
  arr = arr.filter((x: any) => x.bookingId !== bookingId);

  if (arr.length === 0) {
    console.log('🎉 Queue empty → Cleaning storage');
    await AsyncStorage.removeItem('PENDING_APPROVALS');
  } else {
    await AsyncStorage.setItem('PENDING_APPROVALS', JSON.stringify(arr));
  }
}

export async function completeBooking(bookingId: string | number, action: string) {
  const payload = {
    booking_id: bookingId,
    customer_note: 'kdsjlkfja',
    action: action,
  };
  return await customer_accept_completion(payload);
}
