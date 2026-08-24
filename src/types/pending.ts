type PendingService = {
  id: string;
  customer?: { id: string };
  category?: { name?: string; id: string | number };
  fixer_service?: { price?: number };
  subcategory?: {
    id?: string | number;
  };
  first_name?: string;
  fixer?: {
    id?: number | string;
    first_name?: string;
    last_name?: string;
    profile_image?: string;
  };
  service?: {
    name?: string;
    id?: string | number;
  };
  service_detail?: {
    title?: string;
    id?: string | number;
  };
  last_name?: string;
  profile_image?: string;
  status?: string;
  address?: string;
  min_time?: string;
  max_time?: string;
  counter_offer?: any;
  date?: string;
  urgency_level?: string;
  latitude?: string;
  longitude?: string;
  service_id?: string;
};

export default PendingService;

export interface PendingServiceItemProps {
  item: any;
  onCancel: (item: any) => void;
  onChangeTime: () => void;
  onTimeExpired: (id: any) => void;
  unreadMessages: any;
  handleUnread: () => void;
  onRefresh: () => void;
  isExpired?: boolean;
  loading?: any;
}
