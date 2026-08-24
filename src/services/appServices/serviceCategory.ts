import { getApiUrl } from '../../config/env';
import {
  callGetApiWithToken,
  callPostApi,
  callPostUpload,
  deleteApiWithToken,
  getLocationServices,
  saveBookingsPost,
  send_post_message,
  updateApiWithToken,
} from '../network';
import AppURL from '@/constants/URLS';

export const getServiceCategory = async () => {
  // Build the query parameters

  const service_category = getApiUrl(`/api/get-category-list`);

  try {
    const response = await callGetApiWithToken(service_category);
    return response;
  } catch (error) {
    console.log(error);
    throw error; // Re-throw to handle in calling code
  }
};

export const getServiceList = async (id: number) => {
  try {
    const ServiceSubCategory = getApiUrl(`/api/get-subcategory?id=${id}`);
    const response = await callGetApiWithToken(ServiceSubCategory);
    console.log(response);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getSpecificService = async (id: number) => {
  try {
    const ServiceList = getApiUrl(`/api/get-service?id=${id}`);
    const response = await callGetApiWithToken(ServiceList);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const ServiceList = async (id: number) => {
  try {
    const ServiceList = getApiUrl(`/api/get-service-detail?id=${id}`);
    const response = await callGetApiWithToken(ServiceList);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const saveBookingsData = async (data: any) => {
  try {
    const response = await saveBookingsPost(AppURL.save_url, data);
    return response;
  } catch (error: any) {
    console.log(error.message)
  }
};

export const locationLatLong = async (
  latitude: number | string,
  longitude: number | string,
  service_id: number | string,
  sort_by: any,
) => {
  try {
    const service_list = getApiUrl(
      `/api/get-fixer-list?latitude=${latitude}&longitude=${longitude}&service_id=${service_id}&sort_by=${sort_by}`,
    );
    const response = await getLocationServices(service_list);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const dashboard_data = async () => {
  try {
    const response = await callGetApiWithToken(AppURL.dashboard_url);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const service_booking = async () => {
  const service_history = getApiUrl(`/api/get-booking-history`);
  try {
    const response = await callGetApiWithToken(service_history);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const booking_delete = async (id: number | string) => {
  const booking_delete_url = getApiUrl(`/api/booking-delete?id=${id}`);
  try {
    const response = await callGetApiWithToken(booking_delete_url);
    return response;
  } catch (error) {
    throw error;
  }
};

export const accept_customer = async (data: any) => {
  try {
    const response = await saveBookingsPost(AppURL.accept_url, data);
    return response;
  } catch (error) {
    throw error;
  }
};

export const send_message = async (data: any) => {
  try {
    const response = await send_post_message(AppURL.send_messages_url, data);
    return response;
  } catch (error) {
    throw error;
  }
};

export const get_single_chat = async (
  receiver_id: number | string,
  booking_id: number | string,
) => {
  const get_single_chat_url = getApiUrl(
    `/api/get-single-chat?receiver_id=${receiver_id}&booking_id=${booking_id}`,
  );
  try {
    const response = await callGetApiWithToken(get_single_chat_url);
    return response;
  } catch (error) {
    throw error;
  }
};

export const get_single_booking = async (id: number | string) => {
  const get_single_booking_id = getApiUrl(`/api/get-single-booking?id=${id}`);
  try {
    const response = await callGetApiWithToken(get_single_booking_id);
    return response;
  } catch (error) {
    throw error;
  }
};

export const get_all_booking = async () => {
  try {
    const response = await callGetApiWithToken(AppURL.all_booking);
    return response;
  } catch (error) {
    throw error;
  }
};

export const customer_accept_completion = async (data: any) => {
  try {
    const response = await callPostApi(AppURL.customer_complete_job_url, data);
    return response;
  } catch (error) {
    throw error;
  }
};

export const get_all_notification = async (page: number | string) => {
  const get_notification_url = getApiUrl(
    `/api/get-all-notifications?page=${page}`,
  );
  try {
    const response = await callGetApiWithToken(get_notification_url);
    return response;
  } catch (error) {
    throw error;
  }
};

export const read_notification = async (data: any) => {
  try {
    const response = await callPostApi(AppURL.read_notification_url, data);
    return response;
  } catch (error) {
    throw error;
  }
};

export const onMarkAsRead = async (id: string | number) => {
  const mark_as_read = getApiUrl(`/api/mark-as-read/${id}`);
  try {
    const response = await callGetApiWithToken(mark_as_read);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const savePaymentData = async (data: any) => {
  try {
    const response = await callPostApi(AppURL.savePaymentsInfo, data);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getPaymentsData = async () => {
  const get_payment_url = getApiUrl(`/api/payment-card-list`);
  try {
    const response = await callGetApiWithToken(get_payment_url);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const updateUserPayment = async (id: string | number, data: any) => {
  const update_url = getApiUrl(`/api/update-payment-card/${id}`);
  try {
    const response = await callPostApi(update_url, data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const deleteUserCard = async (id: string | number) => {
  const delete_url = getApiUrl(`/api/delete-payment-card/${id}`);
  try {
    const response = await callGetApiWithToken(delete_url);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const fixerRating = async (data: any) => {
  try {
    const response = await callPostApi(AppURL.fixer_rating, data);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const updateProfile = async (data: any) => {
  try {
    const response = await callPostUpload(AppURL.update_profile_url, data);
    return response;
  } catch (error: any) {
    console.log(error.errors);
  }
};

export const fixer_accept = async (data: any) => {
  try {
    const response = await callPostApi(AppURL.fixer_accept_job as any, data);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getAddresses = async () => {
  const get_address_url = getApiUrl('/api/customer-addresses/');
  try {
    const response = await callGetApiWithToken(get_address_url);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const addAddresses = async (data: any) => {
  try {
    const response = await callPostApi(AppURL.customer_address, data);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const updateAddress = async (id: string | number, data: any) => {
  const update_url_address = getApiUrl(`/api/customer-addresses/${id}/update`);
  try {
    const response = await updateApiWithToken(update_url_address, data);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const deleteAddress = async (id: number | string) => {
  const delete_address_url = getApiUrl(`/api/customer-addresses/${id}/delete`);
  try {
    const response = await deleteApiWithToken(delete_address_url);
    return response;
  } catch (error) {
    console.log(error);
  }
};