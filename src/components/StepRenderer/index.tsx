import ServiceCategoryStep from '@/components/ServiceCategory';
import SpecificServiceStep from '@/components/SubCategory';
import LocationTimingStep from '@/components/LocationTiming';
import ServiceProviders from '@/components/ServiceProvider';
import BookingForm from '@/components/BookingForm';
import SpecificServices from '@/components/SpecificService';
import JobDetailsStep from '@/components/JobDetails';
import Sorting from '@/json/sorting';
import { isValidBookingStep } from '@/domain/booking';

/**
 * Maps KikFix booking domain steps (1–7) to UI.
 * Step definitions: src/domain/booking/steps.ts
 */
export const StepRenderer = ({
  step,
  booking_flow,
  user_data,
  handlers,
}: any) => {
  const safeStep = isValidBookingStep(step) ? step : 1;

  switch (safeStep) {
    case 1:
      return (
        <ServiceCategoryStep
          onNext={handlers.handleCategorySelect}
          categories={booking_flow.data.map((cat: any) => ({
            ...cat,
            subcategory_count: cat.subcategory_count ?? '0',
          }))}
          onLoadMore={handlers.handleLoadMoreCategories}
          isLoadingMore={booking_flow.isLoadingMoreCategories}
        />
      );
    case 2:
      return (
        <SpecificServiceStep
          category={booking_flow.selectedCategory}
          onBack={() => booking_flow.setStep(1)}
          onNext={handlers.handleServiceSelect}
          loading={booking_flow.loading}
        />
      );
    case 3:
      return (
        <SpecificServices
          selectedSubcategoryId={
            user_data?.service_id
              ? (user_data.subcategory_id as number)
              : booking_flow.selectedService
          }
          services={booking_flow.selectedJobSize}
          onBack={() => booking_flow.setStep(2)}
          onNext={handlers.handleJobSizeSelect}
          isLoadingMore={booking_flow.loading}
        />
      );
    case 4:
      return (
        <JobDetailsStep
          onBack={() => booking_flow.setStep(3)}
          onNext={handlers.handleJobSize}
          service={booking_flow.services}
          isLoadingMore={booking_flow.loading}
        />
      );
    case 5:
      return (
        <LocationTimingStep
          jobSize={booking_flow.selectedJobSize}
          onBack={() => booking_flow.setStep(4)}
          onNext={handlers.handleLocationTimingSubmit}
        />
      );
    case 6:
      return (
        <ServiceProviders
          onBack={() => booking_flow.setStep(5)}
          onNext={() => booking_flow.setStep(7)}
          services={booking_flow.service_provider}
          item={Sorting}
          value={booking_flow.sortSelect}
          onChangeText={(text: string) => booking_flow.setSortSelect(text)}
          step={safeStep}
        />
      );
    case 7:
      return (
        <BookingForm
          paymentMethod={booking_flow.paymentMethod}
          setPaymentMethod={booking_flow.setPaymentMethod}
          onBack={() => booking_flow.setStep(6)}
          timing={{
            timeSlot: {
              to: user_data?.toTime,
              from: user_data?.fromTime,
            },
            date: user_data?.date,
            urgency: user_data?.urgency_level,
          }}
          providerName="John"
          serviceName={user_data?.serve}
          onChange={booking_flow.setSpecialInstructions}
          location={{
            address:
              user_data?.address != null
                ? String(user_data.address)
                : undefined,
          }}
          onNext={handlers.bookingComplete}
          loadings={booking_flow.loading}
          specialInstructions={booking_flow.specialInstructions}
          setSpecialInstructions={booking_flow.setSpecialInstructions}
          contactPreference={booking_flow.contactPreference}
          setContactPreference={booking_flow.setContactPreference}
        />
      );
    default:
      return (
        <ServiceCategoryStep
          onNext={handlers.handleCategorySelect}
          categories={booking_flow.data.map((cat: any) => ({
            ...cat,
            subcategory_count: cat.subcategory_count ?? '0',
          }))}
          onLoadMore={handlers.handleLoadMoreCategories}
          isLoadingMore={booking_flow.isLoadingMoreCategories}
        />
      );
  }
};
