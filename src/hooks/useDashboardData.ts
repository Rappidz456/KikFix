import { useState } from 'react';
import { dashboard_data } from '@/services/appServices/serviceCategory';
import sortByCreatedAt from '@/utils/sort';
import PendingService from '@/types/pending';

export const useDashboardData = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [services, setServices] = useState({
    total_price_spent: 0,
    total_services: 0,
    average_rating: 0,
    member_since: '',
  });
  const [pending_services, setPendingServices] = useState<PendingService[]>([]);
  const [active_services, setActiveServices] = useState<PendingService[]>([]);
  const [history, setHistory] = useState<any[]>([]);
  const [fixerDoneRequests, setFixerDoneRequests] = useState<PendingService[]>(
    [],
  );

  const dashboard_info = async () => {
    setLoading(true);
    try {
      const response = await dashboard_data();
      setServices({
        total_price_spent: response.data.total_price_spent,
        total_services: response.data.total_services,
        average_rating: response.data.average_rating,
        member_since: response.data.member_since,
      });
      setPendingServices(sortByCreatedAt(response.data.pending_requests));
      setActiveServices(sortByCreatedAt(response.data.active_requests));
      setHistory(sortByCreatedAt(response.data.recent_bookings));
      setFixerDoneRequests(sortByCreatedAt(response.data.fixer_done_requests));
      setLoading(false);
      return response;
    } catch (error) {
      console.log(error);
      setLoading(false);
      throw error; // Re-throw to handle in component if needed
    }
  };

  return {
    services,
    pending_services,
    setActiveServices,
    setPendingServices,
    setServices,
    setFixerDoneRequests,
    fixerDoneRequests,
    loading,
    active_services,
    history,
    setHistory,
    dashboard_info,
  };
};
