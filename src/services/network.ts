import { Alert } from 'react-native';
import {
  getOTPInstance,
  locationServices,
  saveBookingsInstance,
  auth_Instance,
  otp_Instance,
  service_Instance,
  send_messages_instance,
} from './interceptors';
import { AxiosResponse } from 'axios';

export const callPostApi = async <T extends Record<string, any>>(
  url: string,
  data: T,
): Promise<any> => {
  try {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, String(value));
    });

    const response: AxiosResponse = await auth_Instance.post(url, formData);
    return response.data;
  } catch (error: any) {
    console.error('callPostApi error:', error.response?.data);
    throw error;
  }
};

export const callGetApiWithToken = async (url: string): Promise<any> => {
  try {
    const response: AxiosResponse = await service_Instance.get(url);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const deleteApiWithToken = async (url: string): Promise<any> => {
  try {
    const response: AxiosResponse = await auth_Instance.post(url);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const updateApiWithToken = async <T extends Record<string, any>>(
  url: string,
  data: T,
): Promise<any> => {
  try {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, String(value));
    });

    const response: AxiosResponse = await auth_Instance.post(url, formData);
    return response.data;
  } catch (error: any) {
    console.error('callPostApi error:', error.response?.data);
    throw error;
  }
};

export const otpCallPost = async <T extends Record<string, any>>(
  url: string,
  data: T,
): Promise<any> => {
  try {
    const response: AxiosResponse = await otp_Instance.post(url, data);
    return response.data;
  } catch (error: any) {
    throw error;
  }
};

export const saveBookingsPost = async <T extends Record<string, any>>(
  url: string,
  data: T,
): Promise<any> => {
  try {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, String(value));
    });

    const response: AxiosResponse = await saveBookingsInstance.post(
      url,
      formData,
    );
    return response;
  } catch (error: any) {
    // ✅ Handle Axios error structure
    const responseData = error?.response?.data;

    if (responseData) {
      // Handle your specific error format: { "status": false, "message": "..." }
      if (responseData.status === false && responseData.message) {
        Alert.alert('Message', responseData.message);
        return;
      }

      // Handle validation errors
      if (responseData.errors) {
        const firstErrorKey = Object.keys(responseData.errors)[0];
        if (firstErrorKey && responseData.errors[firstErrorKey]?.[0]) {
          Alert.alert('Error', responseData.errors[firstErrorKey][0]);
          return;
        }
      }

      // Handle other potential error formats in response data
      if (responseData.error) {
        Alert.alert('Error', responseData.error);
        return;
      }
    }

    // Handle network errors or other Axios errors
    if (error.message) {
      if (error.message.includes('Network Error')) {
        Alert.alert('Network Error', 'Please check your internet connection');
      } else {
        Alert.alert('Error', error.message);
      }
      return;
    }

    // Fallback for unknown errors
    Alert.alert('Error', 'An unexpected error occurred. Please try again.');
  }
};

export const getLocationServices = async (url: string): Promise<any> => {
  try {
    const response: AxiosResponse = await locationServices.get(url);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const send_post_message = async <T extends Record<string, any>>(
  url: string,
  data: T,
): Promise<any> => {
  try {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, String(value));
    });

    const response: AxiosResponse = await send_messages_instance.post(
      url,
      formData,
    );
    return response.data;
  } catch (error: any) {
    console.error('callPostApi error:', error.response?.data);
    throw error;
  }
};

export const callUploadApi = async (
  url: string,
  data: Record<string, any>,
): Promise<any> => {
  try {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      // ✅ Detect if value is an image/file
      if (
        typeof value === 'object' &&
        value !== null &&
        value.uri &&
        value.type
      ) {
        formData.append(key, value as any);
      } else {
        formData.append(key, String(value));
      }
    });

    const response = await auth_Instance.post(url, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    return response.data;
  } catch (error: any) {
    console.error('callUploadApi error:', error.response?.data);
    throw error;
  }
};

export const callPostUpload = async (
  url: string,
  data: Record<string, any>,
) => {
  try {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        if (typeof value === 'object' && value.uri) {
          formData.append(
            key,
            {
              uri: value.uri,
              type: value.type,
              name: value.name,
            } as any,
            value.name,
          );
        } else {
          formData.append(key, value);
        }
      }
    });

    const response = await auth_Instance.post(url, formData);

    console.log('API Response ✅:', response.data);
    return response.data;
  } catch (error: any) {
    const responseData = error?.response?.data;

    if (responseData) {
      // Handle your specific error format: { "status": false, "message": "..." }
      if (responseData.status === false && responseData.message) {
        Alert.alert('Message', responseData.errors);
        console.log('Alert message:', responseData.errors);
        return;
      }
    }
  }
};
