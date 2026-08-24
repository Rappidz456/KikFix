// utils/timerPersistence.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

/** Keys used for AsyncStorage */
const TIMERS_STORAGE_KEY = 'job_timers';
const _BACKGROUND_TIME_KEY = 'app_background_time';

/**
 * Save all timers (by booking/job) into AsyncStorage.
 * @param timers - Object mapping booking IDs to timer states.
 */
export const saveTimersToStorage = async (timers: Record<string, any>): Promise<void> => {
  try {
    await AsyncStorage.setItem(TIMERS_STORAGE_KEY, JSON.stringify(timers));
    console.log('💾 Timers saved successfully.');
  } catch (error) {
    console.error('❌ Failed to save timers:', error);
  }
};

/**
 * Load timers from AsyncStorage.
 * @returns Parsed timer object or an empty object if none found.
 */
export const loadTimersFromStorage = async (): Promise<Record<string, any>> => {
  try {
    const timersJson = await AsyncStorage.getItem(TIMERS_STORAGE_KEY);
    return timersJson ? JSON.parse(timersJson) : {};
  } catch (error) {
    console.error('❌ Failed to load timers:', error);
    return {};
  }
};

/**
 * Remove a specific booking’s timer data from storage.
 * @param bookingId - The booking ID to remove.
 */
export const clearTimerStorage = async (bookingId: string): Promise<void> => {
  try {
    const timers = await loadTimersFromStorage();
    delete timers[bookingId];
    await saveTimersToStorage(timers);
    console.log('🧹 Cleared timer for booking:', bookingId);
  } catch (error) {
    console.error('❌ Failed to clear timer:', error);
  }
};

/* -------------------------------------------------------------------------- */
/*                            Booking Seen Time APIs                          */
/* -------------------------------------------------------------------------- */

/**
 * Save the timestamp when a booking was first seen by the user.
 * @param jobId - Job or booking ID.
 * @param timestamp - Milliseconds timestamp.
 */
export const saveBookingFirstSeen = async (
  jobId: string | number,
  timestamp: number,
): Promise<void> => {
  try {
    const key = `booking_first_seen_${jobId}`;
    await AsyncStorage.setItem(key, timestamp.toString());
    console.log('💾 Saved booking first seen:', jobId, new Date(timestamp).toISOString());
  } catch (error) {
    console.error('❌ Error saving booking first seen time:', error);
  }
};

/**
 * Load the stored first seen timestamp for a given booking.
 * @param jobId - Job or booking ID.
 * @returns The timestamp in ms, or null if not found.
 */
export const loadBookingFirstSeen = async (jobId: string | number): Promise<number | null> => {
  try {
    const key = `booking_first_seen_${jobId}`;
    const value = await AsyncStorage.getItem(key);
    return value ? parseInt(value, 10) : null;
  } catch (error) {
    console.error('❌ Error loading booking first seen time:', error);
    return null;
  }
};

/**
 * Clear the stored "first seen" time for a specific booking.
 * @param jobId - Job or booking ID.
 */
export const clearBookingFirstSeen = async (jobId: string | number): Promise<void> => {
  try {
    const key = `booking_first_seen_${jobId}`;
    await AsyncStorage.removeItem(key);
    console.log('🧹 Cleared booking first seen:', jobId);
  } catch (error) {
    console.error('❌ Error clearing booking first seen time:', error);
  }
};
