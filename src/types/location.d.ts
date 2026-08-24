export interface LocationData {
  address?: string | null | undefined;
}

export interface TimingData {
  date: string | undefined | number;
  timeSlot: {
    from: string | number | undefined;
    to: string | number | undefined;
  };
  urgency: string | null | undefined;
}

export interface BookingFormProps {
  providerName: string;
  serviceName: string | undefined | null;
  location?: LocationData;
  timing?: TimingData;
  onBack: () => void;
  onNext: () => void;
  onChange: (text: any) => void;
  contactPreference: string;
  setContactPreference: (text: any) => void
  specialInstructions: string;
  setSpecialInstructions: (text: any) => void;
  loadings?: boolean;
  paymentMethod: string;
  setPaymentMethod: (text: any) => void;
}