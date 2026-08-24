import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  FlatList,
  StatusBar,
  TouchableOpacity,
  Pressable,
  SafeAreaView,
  Platform,
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import moment from 'moment';
import { get_all_booking } from '../../../services/appServices/serviceCategory';
import { ArrowLeft } from 'lucide-react-native';
import { colors } from '../../../design-system';
import CustomButton from '../../../components/Button';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import StackParamList from '../../../types/stack';
import { styles } from './styles';

const BookingsCalendar = () => {
  const [items, setItems] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<string>(
    moment().format('YYYY-MM-DD'),
  );
  const [markedDates, setMarkedDates] = useState<any>({});
  const [showAgenda, setShowAgenda] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<any>(null); // ✅ Add this
  const navigation = useNavigation<NavigationProp<StackParamList>>();

  useEffect(() => {
    get_all_booking_list();
  }, []);

  const get_all_booking_list = async () => {
    try {
      const response = await get_all_booking();
      const bookings = response.data || [];

      const agendaData: any = {};
      const datesMarking: any = {};

      // Collect all booking dates
      bookings.forEach((booking: any) => {
        const formattedDate = moment(booking.date, 'DD-MM-YYYY').format(
          'YYYY-MM-DD',
        );

        if (!agendaData[formattedDate]) {
          agendaData[formattedDate] = [];
        }

        agendaData[formattedDate].push({
          id: booking.id,
          name: `Service ID: ${booking.service_id}`,
          height: 70,
          day: formattedDate,
          address: booking.address,
          time: `${booking.min_time} - ${booking.max_time}`,
          status: booking.status,
          urgency: booking.urgency_level,
          contact: booking.contact_method,
          date: booking.date, // Keep original date format
          service_name: booking.category.name,
        });

        // Style booking dates differently
        datesMarking[formattedDate] = {
          customStyles: {
            container: {
              backgroundColor: colors.secondary[100],
              width: 40,
              borderRadius: 30,
              height: 40,
              justifyContent: 'center',
              alignItems: 'center',
            },
            text: {
              color: colors.secondary[500],
              fontWeight: 'bold',
            },
          },
        };
      });

      // Add default styling for ALL dates (even with no bookings)
      const start = moment().startOf('month').subtract(7, 'days');
      const end = moment().endOf('month').add(7, 'days');

      for (let m = moment(start); m.isBefore(end); m.add(1, 'days')) {
        const d = m.format('YYYY-MM-DD');

        if (!datesMarking[d]) {
          datesMarking[d] = {
            customStyles: {
              container: {
                backgroundColor: colors.gray[100],
                width: 40,
                height: 40,
                borderRadius: 30,
                justifyContent: 'center',
                alignItems: 'center',
              },
              text: {
                color: '#333',
              },
            },
          };
        }
      }

      // Style today's date
      const today = moment().format('YYYY-MM-DD');
      if (datesMarking[today]) {
        datesMarking[today] = {
          customStyles: {
            container: {
              backgroundColor: colors.secondary[100],
              width: 40,
              height: 40,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: 30,
            },
            text: {
              color: colors.secondary[500],
              fontWeight: 'bold',
            },
          },
        };
      }

      setItems(agendaData);
      setMarkedDates(datesMarking);

      if (bookings.length > 0) {
        const firstDate = moment(bookings[0].date, 'DD-MM-YYYY').format(
          'YYYY-MM-DD',
        );
        setSelected(firstDate);
      }

      setLoading(false);
    } catch (error) {
      console.log('Error fetching all bookings:', error);
      setLoading(false);
    }
  };

  // Highlight the selected date on top of other markings
  const getMarkedWithSelected = () => {
    const marked = { ...markedDates };

    // Apply selected styling to the chosen date
    if (marked[selected]) {
      marked[selected] = {
        ...marked[selected],
        customStyles: {
          container: {
            ...marked[selected].customStyles.container,
            borderRadius: 30,
            backgroundColor: colors.secondary[100],
            width: 40,
            height: 40,
            justifyContent: 'center',
            alignItems: 'center',
          },
          text: {
            ...marked[selected].customStyles.text,
          },
        },
      };
    } else {
      // If the selected date has no bookings, create a style for it
      marked[selected] = {
        customStyles: {
          container: {
            backgroundColor: '#e6f0ff',
            borderRadius: 30,
            width: 40,
            height: 40,
            justifyContent: 'center',
            alignItems: 'center',
          },
          text: {
            color: '#0077ff',
            fontWeight: 'bold',
          },
        },
      };
    }

    return marked;
  };

  const handleDayPress = (day: any) => {
    setSelected(day.dateString);
    setShowAgenda(true);
  };

  const renderItem = (item: any) => {
    // Convert time to 24-hour format for display
    const formatTime = (timeStr: string) => {
      const time = moment(timeStr, 'HH:mm');
      return time.format('HH:mm');
    };

    // Get day and date from the item
    const day = moment(item.date, 'DD-MM-YYYY').format('ddd');
    const date = moment(item.date, 'DD-MM-YYYY').format('DD');

    return (
      <View style={styles.timelineContainer}>
        {/* Day and Date Header */}
        <View style={styles.dayDateHeader}>
          <View style={styles.dayDateContainer}>
            <Text style={styles.dayText}>{day}</Text>
            <Text style={styles.dateText}>{date}</Text>
          </View>
          <Text style={styles.bookingStatement}></Text>
        </View>

        {/* Timeline with hours and booking details */}
        <View style={styles.timeline}>
          {/* Generate 24-hour timeline */}
          {Array.from({ length: 24 }, (_, i) => {
            const hours = (i + 1).toString().padStart(2, '0'); // ✅ 1 → 24
            const hour = hours.toString().padStart(2, '0');
            const hourDisplay = `${hour}:00`;
            const isCurrentHour = moment().format('HH') === hour;

            // Check if this hour falls within the booking time range
            const bookingStart = item.time.split(' - ')[0];
            const bookingEnd = item.time.split(' - ')[1];
            const isBookingHour =
              hour >= formatTime(bookingStart).split(':')[0] &&
              hour < formatTime(bookingEnd).split(':')[0];

            return (
              <Pressable
                key={i}
                style={[styles.hourRow, isCurrentHour && styles.currentHour]}
                onPress={() => setSelectedBooking(item)} // ✅ Open details
              >
                <Text
                  style={[
                    styles.hourText,
                    isCurrentHour && styles.currentHourText,
                  ]}
                >
                  {hourDisplay}
                </Text>

                {isBookingHour ? (
                  <View
                    style={[
                      styles.bookingSlot,
                      item.urgency === 'high' && styles.highUrgency,
                      item.urgency === 'medium' && styles.mediumUrgency,
                    ]}
                  >
                    <Text style={styles.bookingTitle}>
                      Title: {item.service_name}
                    </Text>
                    <Text style={styles.bookingTime}>Timing: {item.time}</Text>
                    {/* {item.urgency && (
                      <Text
                        style={[
                          styles.urgencyText,
                          item.urgency === 'high' && styles.highUrgencyText,
                          item.urgency === 'medium' && styles.mediumUrgencyText,
                        ]}
                      >
                        {item.urgency.toUpperCase()} URGENCY
                      </Text>
                    )} */}
                  </View>
                ) : (
                  <View style={styles.emptySlot} />
                )}
              </Pressable>
            );
          })}
        </View>
      </View>
    );
  };

  const renderEmptyDate = () => (
    <View style={styles.emptyDate}>
      <Text>No bookings for this date</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#0077ff" />
      </View>
    );
  }

  if (showAgenda) {
    const selectedBookings = items[selected] || [];

    return (
      <SafeAreaView style={styles.container}>
        <View></View>

        <View
          style={{
            marginTop: Platform.OS === 'ios' ? StatusBar.currentHeight : 0,
          }}
        >
          {/* Back button header */}
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => setShowAgenda(false)}
              style={styles.backButton}
            >
              <ArrowLeft size={24} color="#0077ff" />
              <Text style={styles.backText}>Back to Calendar</Text>
            </TouchableOpacity>
          </View>

          {/* Agenda list */}
          <FlatList
            data={selectedBookings}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => renderItem(item)}
            ListEmptyComponent={() => renderEmptyDate()}
            contentContainerStyle={styles.agendaList}
          />
          {selectedBooking && (
            <View style={styles.detailsOverlay}>
              <View style={styles.detailsCard}>
                <Text style={styles.detailsTitle}>
                  {selectedBooking.service_name}
                </Text>

                <View style={styles.detailRow}>
                  <Text style={styles.label}>Service ID:</Text>
                  <Text style={styles.value}>{selectedBooking.id}</Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.label}>Address:</Text>
                  <Text style={styles.value}>{selectedBooking.address}</Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.label}>Date:</Text>
                  <Text style={styles.value}>
                    {moment(selectedBooking.date, 'DD-MM-YYYY').format(
                      'MMMM D, YYYY',
                    )}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.label}>Time:</Text>
                  <Text style={styles.value}>{selectedBooking.time}</Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.label}>Status:</Text>
                  <Text
                    style={[
                      styles.value,
                      selectedBooking.status === 'completed'
                        ? styles.statusCompleted
                        : selectedBooking.status === 'pending'
                        ? styles.statusPending
                        : styles.statusOther,
                    ]}
                  >
                    {selectedBooking.status}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.label}>Urgency:</Text>
                  <Text
                    style={[
                      styles.value,
                      selectedBooking.urgency === 'high'
                        ? styles.urgencyHigh
                        : selectedBooking.urgency === 'medium'
                        ? styles.urgencyMedium
                        : styles.urgencyLow,
                    ]}
                  >
                    {selectedBooking.urgency?.toUpperCase() || 'N/A'}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.label}>Contact Method:</Text>
                  <Text style={styles.value}>{selectedBooking.contact}</Text>
                </View>

                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setSelectedBooking(null)}
                >
                  <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View
        style={{
          marginTop: StatusBar.currentHeight,
        }}
      >
        <View style={styles.arrow}>
          <CustomButton
            style={styles.backBtn}
            element={<ArrowLeft size={18} color={colors.secondary[500]} />}
            title=""
            onPress={() => navigation.goBack()}
          />
        </View>
        <Calendar
          disableAllTouchEventsForInactiveDays={true}
          disableAllTouchEventsForDisabledDays={true}
          hideExtraDays={true}
          onMoveShouldSetResponder={() => false}
          pointerEvents="box-only"
          showSixWeeks={true}
          current={selected}
          onDayPress={handleDayPress}
          markedDates={getMarkedWithSelected()}
          markingType={'custom'}
          theme={{
            backgroundColor: '#ffffff',
            monthTextColor: '#333',
            textMonthFontSize: 18,
            textMonthFontWeight: 'bold',
            textSectionTitleColor: '#666',
            textDayHeaderFontSize: 14,
            textDayHeaderFontWeight: 'normal',
            todayTextColor: '#0077ff',
            dayTextColor: '#333',
            textDayFontSize: 16,
            selectedDayBackgroundColor: '#0077ff',
            selectedDayTextColor: '#ffffff',
          }}
          style={{
            marginTop: 40,
            height: '100%',
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default BookingsCalendar;