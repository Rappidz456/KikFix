export type FixerChat = {
  response_time_mints?: number;
  numeric_distance?: number;
  fixerBookings?: any;
  fixer_service_id?: number;
  booking_id?: number | string;
  price?: string;
  charge_type?: 'hourly' | 'fixed'; // Assuming only these two; update if needed
  category?: string;
  sub_category?: string;
  fixer_id?: number | string;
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
  id?: number | null | string;
};

export type FixerChatArray = {
    fixer: FixerService | null;
}