import React, { useEffect } from 'react';
import { StatusBar, View, BackHandler } from 'react-native';
import FixedHeader from '@/components/NavBar';
import { SpecificService } from '@/types/service';
import { useSelector } from 'react-redux';
import { Store, RootSate } from '@/redux/Store/store';
import StackParamList from '@/types/stack';
import { clearData } from '../../../redux/Reducers/bookingSlice';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { StepRenderer } from '@/components/StepRenderer';
import { useServiceRequest } from '@/hooks/useServiceRequest';

// Main Component
const ServiceRequestScreen = () => {
  const user_data = useSelector((state: RootSate) => state.booking.booking);
  const navigation = useNavigation<NavigationProp<StackParamList>>();

  const {
    goToStep,
    handleCategorySelect,
    handleJobSize,
    handleJobSizeSelect,
    handleLocationTimingSubmit,
    handleServiceSelect,
    handleLoadMoreCategories,
    bookingComplete,
    booking_flow,
  } = useServiceRequest();

 
  // Persist step whenever it changes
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
          previousStep = 3;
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

  const handleGoBack = () => {
    if (booking_flow.step === 1) {
      navigation.goBack();
      Store.dispatch(clearData());
      return;
    }
    if (booking_flow.step > 1) {
      let previousStep = booking_flow.step - 1;

      if (booking_flow.step === 6) {
        previousStep = 5;
      }

      if (booking_flow.step === 5) {
        if (
          user_data?.serve ||
          user_data?.service_detail_id ||
          user_data?.selected_jobDetail_id
        ) {
          previousStep = 4;
        } else {
          // ❌ Property does not exist or is null/undefined/empty
          previousStep = 3;
        }
      }
      goToStep(previousStep);
    }
  };

  return (
    <View className="flex-1 bg-white-50">
      <StatusBar
        barStyle={booking_flow.step > 4 ? 'dark-content' : 'light-content'}
      />
      <FixedHeader
        onBack={booking_flow.step > 0 ? handleGoBack : undefined}
        currentStep={booking_flow.step}
        isBookingStarted={true}
      />
      <StepRenderer
        step={booking_flow.step}
        booking_flow={booking_flow}
        user_data={user_data}
        handlers={{
          handleCategorySelect,
          handleServiceSelect,
          handleJobSizeSelect,
          bookingComplete,
          goToStep,
          handleJobSize,
          handleLoadMoreCategories,
          handleLocationTimingSubmit,
        }}
      />
    </View>
  );
};

export default ServiceRequestScreen;
