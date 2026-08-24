export interface HistoryServiceCardProps {
  item: any;
  onViewDetails?: (item: any) => void;
  loading?: boolean;
}

export interface RecentServiceCardProps {
  serviceName: string;
  createdAt: string;
  rating: number | string;
  onPressDetails: () => void;
}