import { useState } from 'react';
import { Category, SpecificService } from '../types/service';
import { FixerService } from '../types/fixer';

export const useBookingFlow = () => {
  const [step, setStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<any[]>([]);
  const [selectedService, setSelectedService] = useState<number>(0);
  const [selectedJobSize, setSelectedJobSize] = useState<SpecificService[]>([]);
  const [categoryPageUrl, setCategoryPageUrl] = useState<string | null>(null);
  const [isLoadingMoreCategories, setIsLoadingMoreCategories] = useState(false);
  const [service_provider, setServiceProvider] = useState<FixerService[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [data, setData] = useState<Category[]>([]);
  const [sortSelect, setSortSelect] = useState<string>('distance');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [contactPreference, setContactPreference] = useState<
    'phone' | 'email' | 'text'
  >('' as any);
  const [loading, setLoading] = useState<boolean>(false);
  const [lastCalledServiceId, setLastCalledServiceId] = useState<number | null>(
    null,
  );
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<string>('');

  return {
    // state
    step,
    selectedCategory,
    selectedService,
    selectedJobSize,
    categoryPageUrl,
    isLoadingMoreCategories,
    service_provider,
    services,
    data,
    sortSelect,
    specialInstructions,
    contactPreference,
    loading,
    lastCalledServiceId,
    hasMore,
    currentPage,
    paymentMethod,

    // setters
    setCurrentPage,
    setHasMore,
    setStep,
    setLastCalledServiceId,
    setSelectedCategory,
    setSelectedService,
    setSelectedJobSize,
    setCategoryPageUrl,
    setIsLoadingMoreCategories,
    setServiceProvider,
    setServices,
    setData,
    setSortSelect,
    setSpecialInstructions,
    setContactPreference,
    setLoading,
    setPaymentMethod,
  };
};
