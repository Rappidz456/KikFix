import { getApiUrl } from '@/config/env';

const AppURL = {
  save_url: getApiUrl('/api/save-booking'),
  dashboard_url: getApiUrl('/api/customer-dashboard'),
  accept_url: getApiUrl('/api/customer-accept-job'),
  send_messages_url: getApiUrl('/api/send-message'),
  all_booking: getApiUrl('/api/get-all-booking'),
  fixer_accept_job: getApiUrl('/api/fixer-accept-job'),
  customer_complete_job_url: getApiUrl('/api/job-complete-customer'),
  read_notification_url: getApiUrl('/api/notification-read'),
  savePaymentsInfo: getApiUrl('/api/save-payment-card'),
  fixer_rating: getApiUrl('/api/save-rating'),
  update_profile_url: getApiUrl('/api/update-user-profile-detail'),
  fixer_arrived_url: getApiUrl('/api/fixer-arrived'),
  customer_address: getApiUrl('/api/customer-addresses'),
};

export default AppURL;
