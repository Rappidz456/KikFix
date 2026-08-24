import { useEffect } from 'react';
import { Alert } from 'react-native';
import { Store } from '@/redux/Store/store';
import { setStatus, FixerStatus } from '@/redux/Reducers/statusSlice';
import { useToast } from '@/context/ToastContext';
/**
 * Notification Handler Props
 */

interface NotificationHandlerProps {
  type?: string;
  bookingId?: string | number;
  onCompleteJob?: (id: string | number, message: string) => void;
}

/**
 * useNotificationHandler
 * Handles notification-based booking updates (arrived, started, completed, etc.)
 *
 * @param {Object} params
 * @param {string} params.type - Notification type (e.g. 'fixer_arrived', 'fixer_complete')
 * @param {string|number} params.bookingId - Booking identifier
 * @param {(id: string|number, action: 'approve'|'reject') => void} [params.onCompleteJob] - Completion callback
 */

export const useNotificationHandler = ({
  type,
  bookingId,
  onCompleteJob,
}: NotificationHandlerProps) => {
  const { showToast } = useToast();
  useEffect(() => {
    if (!type || !bookingId) return; // guard for invalid params
    /**
     * Helper: Dispatch status + show toast
     */
    const updateBookingStatus = (
      status: string,
      message: string,
      toastType: 'success' | 'error' | 'warning' = 'success',
    ) => {
      Store.dispatch(
        setStatus({
          bookingId: String(bookingId),
          status: status as FixerStatus,
        }),
      );
      if (message) showToast(message, toastType);
    };

    /**
     * Helper: Handle job completion with alert
     */

    const handleJobCompletion = () => {
      console.log("Fixer_done from this file")
    };

    // 🔄 Handle notification types
    switch (type) {
      case 'fixer_arrived':
        updateBookingStatus(
          'fixer_arrived',
          'Your fixer has arrived at your location',
        );
        break;

      case 'fixer_start_job':
        updateBookingStatus('fixer_start', 'Your fixer is on the way!');
        break;

      case 'Fixer Complete Booking':
        handleJobCompletion();
        break;

      default:
        console.warn('⚠️ Unknown notification type received:', type);
        break;
    }
  }, [type, bookingId]);
};
