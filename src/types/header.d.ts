export interface HeaderProps {
  onBack?: () => void;
  currentStep?: number;
  isHistoryScreen?: boolean;
  isProfileScreen?: boolean;
  searchValue?: string;
  onSearchChange?: (text: string) => void;
  showSearch?: boolean;
  isBooking?: boolean;
  isBookingStarted?: boolean;
  onCancel?: () => void;
}
