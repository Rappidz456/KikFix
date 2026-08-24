export type FixerService = {
  response_time_mints?: number;
  numeric_distance?: number;
  fixerBookings?: any;
  id: string | number;
  booking_id?: number | string;
  fixer_service_id?: number;
  price?: string;
  charge_type?: 'hourly' | 'fixed'; // Assuming only these two; update if needed
  category?: string;
  sub_category?: string;
  fixer_id?: number;
  fixer_name?: string;
  fixer_latitude?: number | null;
  fixer_longitude?: number | null;
  fixer_address?: string | null;
  profile_image?: string;
  rating_count?: number;
  average_rating?: number;
  total_jobs_completed?: number;
  distance?: number | null;
  duration?: number | null;
  status?: string
  equipment_charges?: string | number
};

export type FixerServiceArray = {
    fixer: FixerService[];
}

export type SortingProps = {
  id: number,
  sort: string;
}

export interface ServiceProvidersProps {
  services: FixerService[];
  onNext: (id: string | number) => void;
  onBack: () => void;
  value?: string;
  item?: SelectItem[];
  onChangeText: (text: string) => void;
  step?: number;
}

