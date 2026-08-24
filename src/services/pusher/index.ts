// utils/pusherHelper.ts
import Pusher from 'pusher-js';
import ENV, { getApiUrl } from '../../config/env';

export interface PusherOptions {
  userId: string | number | any;
  authToken: string;
  channelName: string; // e.g. private-customer.123
  events?: { [eventName: string]: (data: any) => void };
  onConnected?: () => void;
  onError?: (err: any) => void;
  onSubscribed?: () => void;
  onSubscriptionError?: (status: any) => void;
}

export const initializePusher = ({
  userId,
  authToken,
  channelName,
  events = {},
  onConnected,
  onError,
  onSubscribed,
  onSubscriptionError,
}: PusherOptions) => {
  if (!authToken || !userId) {
    console.error('Missing auth token or userId');
    return null;
  }

  console.log('Initializing Pusher for user:', userId);

  const pusher = new Pusher(ENV.KEY.PUSHER_KEY, {
    cluster: 'ap2',
    forceTLS: true,
    channelAuthorization: {
      endpoint: getApiUrl('/broadcasting/auth'),
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
      transport: 'ajax',
    },
    authEndpoint: getApiUrl('/broadcasting/auth'),
    auth: {
      headers: {
        Authorization: `Bearer ${authToken}`,
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    },
  });

  // 🔹 Subscribe to channel
  const channel = pusher.subscribe(channelName);

  // 🔹 Bind user-defined event handlers
  Object.entries(events).forEach(([eventName, handler]) => {
    channel.bind(eventName, handler);
  });

  // 🔹 Debug/connection handling
  pusher.connection.bind('connected', () => {
    console.log('Pusher connected successfully');
    onConnected?.();
  });

  pusher.connection.bind('error', (err: any) => {
    console.error('Pusher connection error:', err);
    onError?.(err);
  });

  channel.bind('pusher:subscription_succeeded', () => {
    console.log(`Subscribed to ${channelName}`);
    onSubscribed?.();
  });

  channel.bind('pusher:subscription_error', (status: any) => {
    console.error('Subscription error:', status);
    onSubscriptionError?.(status);
  });

  return { pusher, channel };
};
