interface BookingRequest {
  fixer_id?: number;
  per_page?: number;
  page?: number;
  category_id?: number | string;
  subcategory_id?: number | string;
  selected_category_id?: number | string;
  selected_subCategory_id?: number | string;
  selected_specificService_id?: string | number;
  selected_jobDetail_id?: string | number;
  selected_urgency_id?: string;
  service_id?: number | string;
  service_detail_id?: number | string;
  date?: string; // format: DD-MM-YYYY
  time?: string; // format: HH:mm
  address?: string | number;
  name?: string;
  serve?: string;
  latitude?: string | number;
  longitude?: string | number;
  urgency_level?: string | null;
  duration?: string | number | null;
  fixer_duration?: string | number | null;
  price?: string | number;
  fromTime?: string | number;
  toTime?: string | number;
  provider_name?: string;
  sort_by?: string;
  profile_image?: string;
  booking_id?: number;
  distance?: string | number | null;
  category_name?: string;
  subCategory_name?: string;
  specificService_name?: string;
  specificServiceJob_Size?: string;
  equipment?: string;
  equipment_charges?: string | number;
  address_id?: number;
  payment_id?: number | string;
  selected_address_id?: number | string;
  min_time?: string | number;
  max_time?: string | number;
  contact_method?: string;
  instruction?: string;
  fixer_service_id?: number | string;
  charged_type?: string;
  final_price?: string | number;
  min_duration?: string | number | null;
  max_duration?: string | number | null;
}

export interface BookingArray {
  booking: BookingRequest | null | undefined;
}
