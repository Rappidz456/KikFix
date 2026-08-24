// utils/reduxVar.ts
import { useSelector } from 'react-redux';
import { RootSate } from '@/redux/Store/store';

/**
 * Centralized typed selectors for Redux state
 * Keeps all useSelector hooks consistent and easy to maintain.
 */

/** Returns current logged-in user data */
export const useUserData = () =>
  useSelector((state: RootSate) => state.user.user);

/** Returns unread notification count */
export const useUnreadCount = () =>
  useSelector((state: RootSate) => state.unread.unreadCount);

/** Returns full booking object */
export const useBookingData = () =>
  useSelector((state: RootSate) => state.booking.booking);

/** Returns selected job detail ID */
export const useJobDetailId = () =>
  useSelector(
    (state: RootSate) => state.booking.booking?.selected_jobDetail_id,
  );

/** Returns selected urgency ID */
export const useSelectedUrgencyId = () =>
  useSelector((state: RootSate) => state.booking.booking?.selected_urgency_id);

/** Returns selected category ID */
export const useSelectedCategoryId = () =>
  useSelector((state: RootSate) => state.booking.booking?.selected_category_id);

/** Returns selected sub-category ID */
export const useSelectedSubCategoryId = () =>
  useSelector(
    (state: RootSate) => state.booking.booking?.selected_specificService_id,
  );

/** Returns user email from email slice */
export const useUserEmail = () =>
  useSelector((state: RootSate) => state.email.email?.email);

/** Returns user registration email data */
export const useUserRegData = () =>
  useSelector((state: RootSate) => state.user_reg.regData?.email);

/** Returns stepper progress or user flow steps */
export const useUserSteps = () =>
  useSelector((state: RootSate) => state.step.step?.steps);

/** Returns customer data */
export const useCustomerData = () =>
  useSelector((state: RootSate) => state.customer.customer);

/** Returns fixer (handyman) data */
export const useFixerData = () =>
  useSelector((state: RootSate) => state.fixer.fixer);

/** Returns unread message count in chat */
export const useUnreadMessages = () =>
  useSelector((state: RootSate) => state.messages.unreadCounts);

/** Returns unread chat messages per conversation */
export const useChatMessagesCounter = () =>
  useSelector((state: RootSate) => state.messages.unreadCounts);

/** Returns chat unread object for all threads */
export const useChatUnread = () =>
  useSelector((state: RootSate) => state.messages.unreadCounts);

/** Returns booking status state */
export const useStatusChange = () =>
  useSelector((state: RootSate) => state.status.status);

/** Returns booking ID from status state */
export const useStatusBookingId = () =>
  useSelector((state: RootSate) => state.status.bookingId);

/** Returns the registered email */
export const useRegisteredEmail = () =>
  useSelector((state: RootSate) => state.user_reg.regData?.email);

/** Returns the fixer id */
export const useDeclinedFixers = () =>
  useSelector((state: RootSate) => state.fixer_reset.declinedFixers);
