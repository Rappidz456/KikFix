export type Customer = {
  response_time_mints?: number;
  numeric_distance?: number;
  booking_id?: number | string;
  fixerBookings?: any;
  fixer_service_id?: number;
  price?: string;
  charge_type?: 'hourly' | 'fixed'; // Assuming only these two; update if needed
  category?: string;
  sub_category?: string;
  fixer_name?: string;
  fixer_latitude?: number | null;
  fixer_longitude?: number | null;
  customer_latitude?: number | null;
  customer_longitude?: number | null;
  fixer_address?: string | null;
  profile_image?: string;
  rating_count?: number;
  average_rating?: number;
  total_jobs_completed?: number;
  distance?: number | null | string;
  duration?: number | null | string;
  fixer_id?: number | string | null;
};

export type CustomerArray = {
    customer: Customer | null;
}