import {
  addAddresses,
  deleteAddress,
  getAddresses,
  updateAddress,
} from '@/services/appServices/serviceCategory';
import { useToast } from '@/context/ToastContext';
import { useState } from 'react';
import Address from '@/types/addresses';
import { navigateToScreen } from '@/utils/navigation';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import StackParamList from '@/types/stack';
import { Store } from '@/redux/Store/store';
import { setBookingData } from '@/redux/Reducers/bookingSlice';
import { useBookingData } from '@/utils/reduxVar';
import monitoring from '@/services/monitoring';
import {
  buildAddressPayload,
  buildFullAddressLabel,
  normalizeAddressList,
} from '@/hooks/addressHelpers';

export const useManageAddresses = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [isLoadingSave, setSaveLoading] = useState(false);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [isAdding, setIsAdding] = useState(true);
  const navigation = useNavigation<NavigationProp<StackParamList>>();

  const { showToast } = useToast();
  const booking_data = useBookingData();

  const fetchAddressList = async () => {
    setLoading(true);
    try {
      const response = await getAddresses();
      setAddresses(normalizeAddressList(response));
    } catch (error) {
      monitoring.captureError(error, { source: 'fetch_addresses' });
      setAddresses([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAddress = async (values: any, step: number) => {
    const payload = buildAddressPayload(values);
    setSaveLoading(true);

    try {
      const response = await addAddresses(payload);

      if (response) {
        showToast('Address saved successfully!', 'success');
        const fullAddress = buildFullAddressLabel(values);

        Store.dispatch(
          setBookingData({
            ...booking_data,
            latitude: values.lat,
            longitude: values.long,
            address: fullAddress,
            selected_address_id: values.id,
          }),
        );
        if (step === 5) {
          navigateToScreen(navigation, 'Cust', { step: 5, step_data: 5 });
        } else {
          navigateToScreen(navigation, 'manage_address');
        }
      } else {
        showToast('Failed to save address', 'error');
      }
      setSaveLoading(false);
      return;
    } catch (error) {
      showToast('Error saving address', 'error');
      monitoring.captureError(error, { source: 'create_address' });
    } finally {
      setSaveLoading(false);
    }
  };

  const handleUpdateAddress = async (values: any, id: number | string) => {
    const payload = buildAddressPayload(values);
    setSaveLoading(true);
    try {
      const response = await updateAddress(id as string, payload);
      if (response) {
        showToast('Address updated successfully!', 'success');
        return response;
      } else {
        showToast('Failed to update address', 'error');
      }
      setSaveLoading(false);
    } catch (error) {
      showToast('Error updating address', 'error');
      monitoring.captureError(error, { source: 'update_address' });
    } finally {
      setSaveLoading(false);
    }
  };

  const deleteUserAddress = async (id: string | number) => {
    try {
      const response = await deleteAddress(id);
      if (response) {
        showToast('Deleted successfully', 'success');
        await fetchAddressList();
      }
      return response;
    } catch (error) {
      monitoring.captureError(error, { source: 'delete_address' });
    }
  };

  return {
    loading,
    setLoading,
    addresses,
    isAdding,
    isLoadingSave,
    setSaveLoading,
    setAddresses,
    fetchAddressList,
    deleteUserAddress,
    handleUpdateAddress,
    handleCreateAddress,
    setIsAdding,
  };
};
