import { customer_accept_completion } from '@/services/appServices/serviceCategory';

const useOnCompleteJob = () => {
  const onSatisfiedJob = async (id: string | number | null | undefined) => {
    const data = {
      booking_id: id,
      action: 'approve',
      customer_note: 'Satisfied',
    };
    try {
      const response = await customer_accept_completion(data);
      console.log(response);
      return response;
    } catch (error) {
      console.log(error);
    }
  };
  const onNotSatisfyJob = async (id: string | number | null | undefined) => {
    const data = {
      booking_id: id,
      action: 'approve',
      customer_note: 'Not Satisfied',
    };
    try {
      const response = await customer_accept_completion(data);
      console.log(response);
      return response;
    } catch (error) {
      console.log(error);
    }
  };
  return {
    onSatisfiedJob,
    onNotSatisfyJob
  };
};

export default useOnCompleteJob;
