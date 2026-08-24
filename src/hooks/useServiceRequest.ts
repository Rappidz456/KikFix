import React, { useRef } from 'react';
import { Alert, BackHandler } from 'react-native';
import { useSelector } from 'react-redux';
import { useNavigation, useRoute } from '@react-navigation/native';
import { clearData, setBookingData } from '@/redux/Reducers/bookingSlice';
import { setCustomerData } from '@/redux/Reducers/customSlice';
import { setStep } from '@/redux/Reducers/stepSlice';
import { useBookingFlow } from '@/hooks/useBookingFlow';
import { RootSate, Store } from '@/redux/Store/store';
import StackParamList from '@/types/stack';
import { navigateToScreen } from '@/utils/navigation';
import type { NavigationProp, RouteProp } from '@react-navigation/native';
import type { SpecificService } from '@/types/service';
import {
  getServiceCategory,
  getServiceList,
  getSpecificService,
  locationLatLong,
  saveBookingsData,
  ServiceList,
} from '@/services/appServices/serviceCategory';
import { resetDeclinedFixers } from '@/redux/Reducers/fixerResetSlice';
import { useBookingData } from '@/utils/reduxVar';
import numberFormat from '@/utils/numbeformat';
import { time_duration } from '@/utils/timeUtil';
import { setServiceProvider } from '@/redux/Reducers/serviceProvidersRender';

type CustScreenRouteProp = RouteProp<StackParamList, 'Cust'>;

export const useServiceRequest = () => {
  const booking_flow = useBookingFlow();
  const user_booking_steps = useSelector(
    (state: RootSate) => state.step.step?.steps,
  );
  const service_provider = useSelector(
    (state: RootSate) => state.providers_slice.service_providers,
  );

  const navigation = useNavigation<NavigationProp<StackParamList>>();
  const route = useRoute<CustScreenRouteProp>();
  const { step, step_data } = route.params ?? {};
  const user_data = useBookingData();

  React.useEffect(() => {
    if (step === 2) {
      booking_flow.setStep(2);
      return;
    }
    if (user_booking_steps) {
      booking_flow.setStep(user_booking_steps);
    } else if (step) {
      booking_flow.setStep(step);
    }
  }, []);

  React.useEffect(() => {
    if (booking_flow.step === 6 && service_provider) {
      onGetServiceProviders();
      Store.dispatch(setServiceProvider(false));
    }
  }, [booking_flow.step, service_provider]);
  // Persist step whenever it changes
  React.useEffect(() => {
    if (booking_flow.step) {
      Store.dispatch(setStep({ steps: booking_flow.step }));
    }
  }, [booking_flow.step]);

  // 🔹 Effect 1: Fetch data when step changes
  React.useEffect(() => {
    // Fetch category list always
    onGetInitialCategories();

    // Fetch subcategory list if category exists
    if (user_data?.category_id && !booking_flow.selectedCategory.length) {
      onGetServiceList(user_data.category_id as number);
      return;
    }

    // Fetch specific services if subcategory exists
    if (user_data?.subcategory_id && !booking_flow.selectedJobSize.length) {
      getSpecificServices(user_data.subcategory_id as number);
      return;
    }

    // Fetch service details (getServiceLists) only when needed
    if (user_data?.service_id && !booking_flow.services.length) {
      getServiceLists(user_data.service_id as number);
    }

    // Fetch service providers when sorting changes
    if (booking_flow.sortSelect) {
      onGetServiceProviders();
    }

    // Handle step_data navigation
    if (step_data === 6) {
      booking_flow.setStep(6);
    }
  }, [
    user_data?.category_id,
    user_data?.subcategory_id,
    user_data?.service_detail_id,
    booking_flow.sortSelect,
    step_data,
  ]);

  // 🔹 Effect 2: Back button handler
  React.useEffect(() => {
    const handleGoBack = () => {
      // Case 1 → If user is at step 1 → exit flow
      if (booking_flow.step === 1) {
        Store.dispatch(clearData());
        navigation.goBack();
        return;
      }

      // Case 2 → Otherwise go one step back
      let previousStep = booking_flow.step - 1;

      if (booking_flow.step === 6) {
        previousStep = 5;
      }

      if (booking_flow.step === 5) {
        const selectedService = booking_flow.selectedJobSize.find(
          (item: SpecificService) => item.id === user_data?.service_detail_id,
        );
        if (selectedService?.job_size === false) {
          previousStep = 3; // skip step 4
        }
      }

      if (booking_flow.step === 3 && !user_data?.service_id) {
        previousStep = 1;
      }

      goToStep(previousStep);
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      handleGoBack,
    );

    return () => backHandler.remove();
  }, [booking_flow.step, user_data, booking_flow.selectedJobSize, navigation]);

  const onGetCategory = async () => {
    booking_flow.setIsLoadingMoreCategories(true);
    try {
      const response = await getServiceCategory();

      booking_flow.setData(prev => {
        const safePrev = Array.isArray(prev) ? prev : [];
        const existingIds = new Set(safePrev.map(item => item?.id));
        const newData = Array.isArray(response?.data) ? response.data : [];
        const newItems = newData.filter(
          (item: any) => item?.id && !existingIds.has(item.id),
        );

        return [...safePrev, ...newItems];
      });
    } catch (error) {
      console.log(error);
    } finally {
      booking_flow.setIsLoadingMoreCategories(false);
    }
  };

  // For initial load
  const onGetInitialCategories = async () => {
    if (booking_flow.isLoadingMoreCategories) return;

    booking_flow.setIsLoadingMoreCategories(true);
    try {
      const response = await getServiceCategory();
      booking_flow.setData(response?.data || []);
    } catch (error) {
      console.log(error);
    } finally {
      booking_flow.setIsLoadingMoreCategories(false);
    }
  };

  const handleLoadMoreCategories = () => {
    if (booking_flow.hasMore && !booking_flow.isLoadingMoreCategories) {
      onGetCategory();
    }
  };

  const onGetServiceList = React.useCallback(async (id: number) => {
    booking_flow.setLoading(true);
    try {
      console.log('Fetching service list for category:', id);
      const result = await getServiceList(id);
      const subcategories = result.data;
      booking_flow.setSelectedCategory(subcategories);
      booking_flow.setLoading(false);
      return result.data;
    } catch (error) {
      console.error('Error fetching service list:', error);
      booking_flow.setLoading(false);
    }
  }, []);

  const getSpecificServices = async (
    id: number,
    per_page?: string | number,
    page?: number | string,
  ) => {
    booking_flow.setLoading(true);
    try {
      const result = await getSpecificService(id);
      const services = result.data;
      booking_flow.setSelectedJobSize(services);
      booking_flow.setLoading(false);
      return result.data;
    } catch (error) {
      console.log(error);
      booking_flow.setLoading(false);
    }
  };

  const getServiceLists = React.useCallback(
    async (id: number) => {
      booking_flow.setLoading(true);
      try {
        console.log('Fetching service list for detail ID:', id);
        const result = await ServiceList(id);
        const services = result.data;
        console.log(services);
        booking_flow.setServices(services);
        booking_flow.setLoading(false);
        return services;
      } catch (error: any) {
        if (error.name !== 'AbortError') {
          console.log('Error in getServiceLists:', error);
          booking_flow.setLoading(false);
        }
      }
    },
    [booking_flow.setServices],
  );

  const onGetServiceProviders = async () => {
    try {
      const response = await locationLatLong(
        Number(user_data?.longitude),
        Number(user_data?.latitude),
        Number(user_data?.service_id),
        booking_flow.sortSelect,
      );
      const result = response.data;
      console.log('Service Provider', result);
      booking_flow.setServiceProvider(result);
      return result;
    } catch (error) {
      console.log(error);
    }
  };

  const bookingComplete = async () => {
    const payload = {
      ...(user_data?.booking_id ? { booking_id: user_data.booking_id } : {}),
      category_id: user_data?.category_id,
      subcategory_id: user_data?.subcategory_id,
      service_id: user_data?.service_id,
      ...(user_data?.service_detail_id != null
        ? { service_detail_id: user_data.service_detail_id }
        : ''),
      latitude: user_data?.latitude,
      longitude: user_data?.longitude,
      address:
        user_data?.address != null ? String(user_data.address) : undefined,
      urgency_level: user_data?.urgency_level?.toLocaleLowerCase(),
      date: user_data?.date,
      fixer_id: user_data?.fixer_id,
      min_time: `${user_data?.fromTime}`,
      max_time: `${user_data?.toTime}`,
      contact_method: booking_flow.contactPreference,
      instruction: booking_flow.specialInstructions,
      address_id: user_data?.address_id || user_data?.selected_address_id,
      equipment: user_data?.equipment?.toString(),
      payment_id: user_data?.payment_id,
      fixer_service_id: user_data?.fixer_service_id,
    };
    console.log('Booking Payload:', payload);
    booking_flow.setLoading(true);
    try {
      const response = await saveBookingsData(payload);
      if (response) {
        Store.dispatch(
          setBookingData({
            ...user_data,
            booking_id: response.data.data.id,
            final_price:
              user_data?.equipment === 'yes'
                ? user_data.charged_type === 'hourly'
                  ? numberFormat(
                      Number(
                        time_duration(
                          user_data?.fromTime as string,
                          user_data?.toTime as string,
                        ),
                      ) *
                        Number(user_data?.price) +
                        Number(user_data?.equipment_charges),
                    )
                  : numberFormat(
                      Number(user_data?.price) +
                        Number(user_data?.equipment_charges),
                    )
                : user_data?.equipment === 'no'
                ? user_data.charged_type === 'hourly'
                  ? numberFormat(
                      Number(
                        time_duration(
                          user_data?.fromTime as string,
                          user_data?.toTime as string,
                        ),
                      ) * Number(user_data?.price),
                    )
                  : numberFormat(Number(user_data?.price))
                : (null as any),
          }),
        );
        Store.dispatch(
          setCustomerData({
            customer_latitude: response.data.data.latitude,
            customer_longitude: response.data.data.longitude,
            fixer_service_id: response.data.data.service_id,
            fixer_latitude: response.data.data.fixer.contact_latitude,
            fixer_longitude: response.data.data.fixer.contact_longitude,
            fixer_id: response.data.data.fixer.id,
            booking_id: response.data.data.id,
            distance: user_data?.distance,
            duration: user_data?.duration,
          }),
        );
        Store.dispatch(resetDeclinedFixers());
        navigateToScreen(navigation, 'confirm');
      }
      booking_flow.setLoading(false);
    } catch (error: any) {
      booking_flow.setLoading(false);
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

  const handleCategorySelect = async (selected: any) => {
    try {
      onGetServiceList(selected);
      console.log(selected);
      booking_flow.setStep(2);
    } catch (err) {
      console.log(err);
    }
  };

  const handleServiceSelect = async (service: any) => {
    try {
      getSpecificServices(service);
      booking_flow.setSelectedService(service);
      console.log(service);
      booking_flow.setStep(3);
    } catch (error) {
      console.log(error);
    }
  };

  const handleJobSizeSelect = (jobSize: any) => {
    getServiceLists(jobSize);
    const selectedService = booking_flow.selectedJobSize.find(
      (item: SpecificService) => item.id === jobSize,
    );
    if (selectedService?.job_size === true) {
      booking_flow.setStep(4);
    } else {
      booking_flow.setStep(5);
    }
  };

  const handleJobSize = (id: any) => {
    console.log(id);
    booking_flow.setStep(5);
  };

  const handleLocationTimingSubmit = (data: any) => {
    console.log(data);
    booking_flow.setStep(6);
  };

  const goToStep = (newStep: number) => {
    booking_flow.setStep(newStep);
    if (newStep === 3 && user_data?.service_id) {
      getSpecificServices(user_data.subcategory_id as number);
    }
    if (newStep === 2 && user_data?.subcategory_id) {
      onGetServiceList(user_data.category_id as number);
    }
  };

  return {
    booking_flow,
    user_data,
    handleCategorySelect,
    handleServiceSelect,
    handleJobSizeSelect,
    getServiceLists,
    bookingComplete,
    goToStep,
    handleJobSize,
    handleLocationTimingSubmit,
    handleLoadMoreCategories,
    onGetInitialCategories,
    onGetServiceProviders,
  };
};
