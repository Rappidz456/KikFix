export interface Notifications {
  id: string | number | null;
  title: string;
  message: string;
  timestamp: string | number | Date;
  read: boolean;
  providerImage?: string;
  actionable?: boolean;
  providerName?: string;
  senderId?: number;
  receiverId?: number;
}

export interface NotificationCardProps {
  item: Notifications;
  onMarkAsRead?: (id: string | number) => void;
  onTrack?: (id: string | number | null | any) => void;
  onMessage?: (id: string | number | null | any) => void;
  onRate?: (id: string | number | null | any) => void;
  onUseOffer?: (item: Notifications) => void;
  formatTime: (timestamp: string | number | null | any) => string;
}

export interface NotificationComponent {
  id: string | number;
  title: string;
  message: string;
  timestamp: string | number;
  read: boolean;
  actionable?: boolean;
  providerImage?: string;
  providerName?: string;
  senderId?: number;
  receiverId?: number;
  formatTime: (timestamp: string | number | null) => string;
}

export type NotificationProps = {
  id: number;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  actionable?: boolean;
  providerImage?: string;
  providerName?: string;
  senderId?: number;
  receiverId?: number;
};
