import { useToast } from '@/context/ToastContext';
import { fixer_accept } from '@/services/appServices/serviceCategory';

export const useFixerAccept = () => {
  const { showToast } = useToast();

  const fixerAccept = async (
    id: string | number,
    dashboard_info: () => Promise<void>,
  ) => {
    const data = {
      booking_id: id,
      action: 'not_respond',
      fixer_note: 'blah blah',
    };
    try {
      const response = await fixer_accept(data);
      console.log(response);
      if (response) {
        showToast('Fixer Not Responded', 'error');
        dashboard_info();
        return response;
      }
      return;
    } catch (error) {
      console.log(error);
    }
  };
  return {
    fixerAccept,
  };
};