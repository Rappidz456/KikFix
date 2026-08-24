import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  ScrollView,
  SafeAreaView,
  RefreshControl,
} from 'react-native';
import { colors } from '@/design-system';
import { TrendingUp } from 'lucide-react-native';
import ServiceCategoryStep from '@/components/ServiceCategory';
import { useBookingFlow } from '@/hooks/useBookingFlow';
import {
  fixerRating,
  getServiceCategory,
  getServiceList,
  get_single_booking,
} from '@/services/appServices/serviceCategory';
import CustomButton from '@/components/Button';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import StackParamList from '@/types/stack';
import FixedHeader from '@/components/NavBar';
import { styles } from './styles';
import useOnCompleteJob from '@/hooks/useOnCompleteJob';
import { useBottomSheet } from '@/context/BottomSheetContext';
import JobAcceptanceSheet from '@/components/JobAcceptance';
import { useDashboardData } from '@/hooks/useDashboardData';
import RatingSheet from '@/components/Rating';
import { useToast } from '@/context/ToastContext';
import sortByCreatedAt from '@/utils/sort';

const HomePage = () => {
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredCategories, setFilteredCategories] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const booking_flow = useBookingFlow();
  const navigation = useNavigation<NavigationProp<StackParamList>>();

  const { onNotSatisfyJob, onSatisfiedJob } = useOnCompleteJob();
  const { openBottomSheet, closeBottomSheet } = useBottomSheet();
  const { dashboard_info, setActiveServices, setHistory, fixerDoneRequests } =
    useDashboardData();
  const { showToast } = useToast();

  // Track pending fixer_done jobs
  const [pendingFixerDone, setPendingFixerDone] = useState<any[]>([]);

  // Fetch categories
  useEffect(() => {
    fetchCategories();
    dashboard_info();
  }, []);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    if (!text.trim()) {
      setFilteredCategories(booking_flow.data);
      return;
    }
    const filtered = booking_flow.data.filter((item: any) =>
      item?.name?.toLowerCase().includes(text.toLowerCase()),
    );
    setFilteredCategories(filtered);
  };

  const fetchCategories = async (url?: string) => {
    if (booking_flow.isLoadingMoreCategories) return;

    booking_flow.setIsLoadingMoreCategories(true);
    try {
      const response = await getServiceCategory();
      const newData = response?.data || [];
      booking_flow.setData(prev => (url ? [...prev, ...newData] : newData));
      booking_flow.setCategoryPageUrl(response.pagination?.next_page);
      booking_flow.setHasMore(!!response.pagination?.next_page);
    } catch (error) {
      console.log('Pagination error:', error);
    } finally {
      booking_flow.setIsLoadingMoreCategories(false);
    }
  };

  const handleLoadMoreCategories = () => {
    if (!booking_flow.isLoadingMoreCategories && booking_flow.hasMore) {
      fetchCategories(booking_flow.categoryPageUrl as string);
    }
  };

  const onGetServiceList = useCallback(async (id: number) => {
    booking_flow.setLoading(true);
    try {
      const result = await getServiceList(id);
      booking_flow.setSelectedCategory(result.data);
      booking_flow.setLoading(false);
      return result.data;
    } catch (error) {
      console.error('Error fetching service list:', error);
      booking_flow.setLoading(false);
    }
  }, []);

  const handleCategorySelect = async (selected: any) => {
    try {
      onGetServiceList(selected);
      navigation.navigate('Cust', { step: 2, step_data: 2 });
      booking_flow.setStep(2);
    } catch (err) {
      console.log(err);
    }
  };

  const handleRateFixer = (bookingId: string, userId: string, type: string) => {
    openBottomSheet(
      <RatingSheet
        onSubmit={async rating => {
          const data = {
            booking_id: bookingId,
            reviewee_id: userId,
            reviewee_type: type,
            rating,
            review: '',
          };
          try {
            const response = await fixerRating(data);
            if (response) {
              closeBottomSheet();
              showToast('Rated SuccessFully', 'success');
              await dashboard_info();
              return response;
            }
          } catch (error) {
            console.log('❌ Rating failed:', error);
          }
        }}
        onCancel={closeBottomSheet}
      />,
      ['30%'],
    );
  };

  const onNotSatisfied = async (id: string, fixer_id: string) => {
    handleRateFixer(id, fixer_id, 'fixer');
    onNotSatisfyJob(id);
    showToast('Job Completed', 'success');
    setActiveServices(prev => prev.filter(job => job.id !== id));
    setPendingFixerDone(prev => prev.filter(job => job.id !== id));

    try {
      const completeBooking = await get_single_booking(id);
      setHistory(prevJobs => {
        const exists = prevJobs.some(job => job.id === id);
        return sortByCreatedAt(
          exists
            ? prevJobs.map(job =>
                job.id === id ? { ...job, ...completeBooking.data } : job,
              )
            : [completeBooking.data, ...prevJobs],
        );
      });
    } catch (error) {
      console.log(error);
    }
  };

  const onSatisfied = async (id: string, fixer_id: string) => {
    handleRateFixer(id, fixer_id, 'fixer');
    onSatisfiedJob(id);
    showToast('Job Completed', 'success');
    setActiveServices(prev => prev.filter(job => job.id !== id));
    setPendingFixerDone(prev => prev.filter(job => job.id !== id));

    try {
      const completeBooking = await get_single_booking(id);
      setHistory(prevJobs => {
        const exists = prevJobs.some(job => job.id === id);
        return sortByCreatedAt(
          exists
            ? prevJobs.map(job =>
                job.id === id ? { ...job, ...completeBooking.data } : job,
              )
            : [completeBooking.data, ...prevJobs],
        );
      });
    } catch (error) {
      console.log(error);
    }
  };

  // Watch active services to track fixer_done jobs
  useEffect(() => {
    if (!fixerDoneRequests) return;
    const fixerDoneJobs = fixerDoneRequests.filter(
      job => job.status === 'fixer_done',
    );
    setPendingFixerDone(fixerDoneJobs);
  }, [fixerDoneRequests]);

  // Open JobAcceptanceSheet for the first pending fixer_done job
  useEffect(() => {
    if (!pendingFixerDone || pendingFixerDone.length === 0) return;

    const job = pendingFixerDone[0];

    const fetchBookingAndOpen = async () => {
      try {
        const booking = await get_single_booking(job.id);
        openBottomSheet(
          <JobAcceptanceSheet
            onNotSatisfied={() => onNotSatisfied(job.id, job.fixer_id)}
            onSatisfied={() => onSatisfied(job.id, job.fixer_id)}
            NotSatisfied="Not Satisfied"
            Satisfied="Yes Satisfied"
            titleStyle={styles.h4Black900}
            bottomSheetInnerView={styles.bottomSheetInnerView}
            styleBtnCancel={styles.btnCancel}
            btnCancelText={styles.btnCancelText}
            styleBtnCancelYes={styles.btnCancelYes}
            btnYesText={styles.linkWhite100}
          />,
          ['25%'],
        );
      } catch (error) {
        console.log('Failed to fetch booking:', error);
      }
    };

    fetchBookingAndOpen();
  }, [pendingFixerDone]);

  const renderPopularItem = useCallback(
    ({ item }: any) => (
      <ServiceCategoryStep
        categories={[item]}
        onNext={handleCategorySelect}
        isHomeScreen
        customStyle={{}}
        isStyle
        onLoadMore={() => {}}
        isLoadingMore={false}
      />
    ),
    [],
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    booking_flow.setData([]);
    booking_flow.setSelectedCategory([]);
    try {
      await fetchCategories(booking_flow.categoryPageUrl as string);
    } catch (error) {
      console.error(error);
    } finally {
      setRefreshing(false);
    }
  }, [booking_flow]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, backgroundColor: colors.white[50] }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          nestedScrollEnabled={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          <FixedHeader
            showSearch
            searchValue={searchQuery}
            onSearchChange={handleSearch}
          />

          {/* POPULAR SERVICES */}
          {!searchQuery.trim() && (
            <>
              <View style={styles.popularServicesPos}>
                <TrendingUp size={20} color={colors.secondary[500]} />
                <Text style={styles.h5Black900}>Popular Services</Text>
              </View>
              <View style={styles.popularServicesList}>
                <FlatList
                  data={booking_flow.data?.slice(0, 3) || []}
                  keyExtractor={item => item.id.toString()}
                  renderItem={renderPopularItem}
                  numColumns={3}
                  showsVerticalScrollIndicator={false}
                />
              </View>

              <View style={styles.container}>
                <View style={styles.card}>
                  <View style={styles.content}>
                    <Text style={styles.smallText}>Special Offer</Text>
                    <Text style={styles.mainText}>Get 25% OFF</Text>
                    <Text style={styles.mainText}>
                      On your first booking this month
                    </Text>
                    <CustomButton
                      title="Claim Now"
                      textStyle={styles.buttonText}
                      style={styles.button}
                      onPress={() => {}}
                    />
                  </View>
                </View>
              </View>

              <View style={styles.allServicesView}>
                <Text style={styles.h5Black900Top}>All Services</Text>
              </View>
            </>
          )}

          {searchQuery.trim() && filteredCategories.length === 0 && (
            <View style={{ padding: 20, alignItems: 'center' }}>
              <Text style={{ color: colors.gray[500], fontSize: 16 }}>
                No services found
              </Text>
            </View>
          )}

          <ServiceCategoryStep
            categories={(searchQuery.trim()
              ? filteredCategories
              : booking_flow.data
            ).map((cat: any) => ({
              ...cat,
              subcategory_count: cat.subcategory_count ?? '0',
            }))}
            onNext={handleCategorySelect}
            onLoadMore={handleLoadMoreCategories}
            isLoadingMore={booking_flow.isLoadingMoreCategories}
            isHomeScreen
            customStyle={{}}
          />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default HomePage;
