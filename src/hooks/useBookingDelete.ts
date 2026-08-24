import { useToast } from '@/context/ToastContext';
import { booking_delete } from '@/services/appServices/serviceCategory';
import { useState } from 'react';

export const useBookingDelete = () => {
  const [loadingJobId, setLoadingJobId] = useState<string | number | null>(
    null,
  );
  const { showToast } = useToast();
  const deleteBooking = async (id: string | number) => {
    setLoadingJobId(id);
    try {
      const response = await booking_delete(id);
      if (response) {
        showToast('Booking Deleted', 'success');
      }
      setLoadingJobId(null);
      return response;
    } catch (error) {
      console.log(error);
      setLoadingJobId(null);
    }
  };
  return {
    loadingJobId,
    deleteBooking,
  };
};
