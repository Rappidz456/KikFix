// src/components/ServiceSummary.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Navigation } from 'lucide-react-native';
import { colors, typography } from '@/design-system';
import { horizontalScale, verticalScale, fontScale } from '@/utils/screenSize';

interface ServiceSummaryProps {
  booking_data: any;
  date?: string;
  summaryAddress?: string;
  currentFromTime?: string;
  currentToTime?: string;
  currentUrgency?: string | number;
  toolsOption?: any;
  error?: boolean;
  data: { value: string; label: string }[];
  urgencyOptions: { id: string | number; name: string }[];
  selectedUrgency?: string | number;
  getCalculatedToTime: (from: string, duration: string) => string;
}

const ServiceSummary: React.FC<ServiceSummaryProps> = ({
  booking_data,
  date,
  summaryAddress,
  currentFromTime,
  currentToTime,
  currentUrgency,
  toolsOption,
  error,
  data,
  urgencyOptions,
  selectedUrgency,
  getCalculatedToTime,
}) => {
  // Determine if component should render
  const shouldRender =
    ((booking_data?.serve === 'Custom Hours' &&
      currentFromTime &&
      currentToTime) ||
      (booking_data?.service_detail_id &&
        booking_data?.serve !== 'Custom Hours' &&
        currentFromTime) ||
      (!booking_data?.service_detail_id &&
        booking_data?.serve !== 'Custom Hours' &&
        currentFromTime &&
        currentToTime)) &&
    date &&
    summaryAddress &&
    currentUrgency &&
    toolsOption &&
    !error;

  if (!shouldRender) return null;

  // Helper to get end time text
  const getTimeText = () => {
    if (
      booking_data?.serve === 'Custom Hours' &&
      (!booking_data?.duration || booking_data.duration === 'null-null')
    ) {
      return currentToTime ? ` – ${currentToTime}` : '';
    }

    if (booking_data?.service_detail_id && booking_data?.duration) {
      return ` – ${getCalculatedToTime(
        currentFromTime as string,
        booking_data.duration,
      )}`;
    }

    if (!booking_data?.service_detail_id && currentToTime) {
      return ` – ${currentToTime}`;
    }

    return '';
  };

  // Get urgency text
  const urgencyText =
    urgencyOptions.find(
      opt => opt.id === (selectedUrgency || booking_data?.selected_urgency_id),
    )?.name ??
    (selectedUrgency || booking_data?.selected_urgency_id);

  // Get formatted date label
  const dateLabel =
    data.find(d => d.value === (date || booking_data?.date))?.label || '—';

  return (
    <View
      style={[
        styles.secondary5005,
        { borderRadius: 16, gap: 8, padding: 16, marginBottom: 24 },
      ]}
    >
      {/* Header */}
      <View
        style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}
      >
        <Navigation size={16} color="#3B82F6" />
        <Text style={[styles.h5Secondary500, { marginLeft: 8 }]}>
          Service Summary
        </Text>
      </View>

      {/* Location */}
      <Text style={styles.textStyle}>
        Location: <Text style={styles.bodyXsBlack900}>{summaryAddress}</Text>
      </Text>

      {/* Date */}
      <Text style={styles.linkBlack600}>
        Date: <Text style={styles.bodySmallBlack600}>{dateLabel}</Text>
      </Text>

      {/* Time */}
      {(currentFromTime || currentToTime) && (
        <Text style={styles.linkBlack600}>
          Time:{' '}
          <Text style={styles.textSmall}>
            {currentFromTime}
            {getTimeText()}
          </Text>
        </Text>
      )}

      {/* Urgency */}
      <Text style={styles.textStyle}>
        Urgency: <Text style={styles.textSmall}>{urgencyText}</Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  addressContainer: {
    width: horizontalScale(370),
  },
  textStyle: {
    ...typography.link,
    color: colors.black[900],
  },
  changebtn: {
    width: horizontalScale(90),
    height: verticalScale(32),
    borderRadius: 8,
    backgroundColor: colors.secondary[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
  textSmall: {
    ...typography.bodySmall,
    color: colors.black[600],
  },
  addNewBtn: {
    backgroundColor: colors.secondary[500],
    width: horizontalScale(140),
    height: verticalScale(40),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  savedAddressContainer: {
    width: horizontalScale(355),
    height: verticalScale(50),
    borderRadius: 10,
    backgroundColor: colors.gray[100],
    marginBottom: verticalScale(10),
  },
  inputText: {
    height: verticalScale(50),
    paddingLeft: horizontalScale(18),
    fontSize: fontScale(15),
    color: 'black',
    borderColor: '#D9D9D9',
    backgroundColor: '#F3F3F5',
    borderRadius: 10,
    width: horizontalScale(355),
  },
  dropdownStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    height: verticalScale(40),
    paddingLeft: horizontalScale(18),
    borderColor: '#D9D9D9',
    backgroundColor: '#F3F3F5',
    borderRadius: 10,
    width: horizontalScale(170),
  },
  dropdownTimeStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    height: verticalScale(40),
    paddingLeft: horizontalScale(18),
    borderColor: '#D9D9D9',
    backgroundColor: '#F3F3F5',
    borderRadius: 10,
    width: horizontalScale(370),
  },
  clearIcon: {
    position: 'absolute',
    width: horizontalScale(20),
    height: verticalScale(20),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.black[100],
    borderRadius: 20,
    right: horizontalScale(25),
    top: verticalScale(16),
    zIndex: 10,
  },
  btn: {
    width: '100%', // w-full
    height: 48, // h-12 → 12 * 4px = 48px
    paddingHorizontal: 16, // px-4 → 4 * 4px
    paddingVertical: 8, // py-2 → 2 * 4px
    borderRadius: 8, // rounded-md
    backgroundColor: colors.secondary[500],
    flexDirection: 'row', // flex-row
    alignItems: 'center', // items-center
    justifyContent: 'center', // justify-center
  },
  btnChoose: {
    width: '90%', // w-full
    height: verticalScale(50), // h-12 → 12 * 4px = 48px
    borderRadius: 8, // rounded-md
    backgroundColor: colors.secondary[500],
    flexDirection: 'row', // flex-row
    alignItems: 'center', // items-center
    justifyContent: 'center', // justify-center
  },
  btnEnabled: {
    backgroundColor: colors.secondary[500],
  },
  btnDisabled: {
    backgroundColor: colors.gray[100],
  },
  calendarBtn: {
    marginTop: verticalScale(8),
    width: horizontalScale(370),
    height: verticalScale(45),
    backgroundColor: colors.gray[100],
    borderRadius: 15,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: horizontalScale(19),
  },
  secondary5005: {
    backgroundColor: colors.secondary[5],
    borderColor: colors.secondary[500],
  },
  h5Secondary500: {
    ...typography.h5,
    color: colors.secondary[500],
    width: horizontalScale(250),
  },
  bodySmall500: {
    ...typography.bodySmall,
    color: colors.secondary[500],
  },
  bodySmallTextCenter: {
    ...typography.h6,
    textAlign: 'center',
    color: colors.black[900],
  },
  linkBlack600: {
    ...typography.link,
    color: colors.black[900],
  },
  h6Black900: {
    ...typography.h6,
    color: colors.black[900],
  },
  bodyXsTextCenter: {
    ...typography.bodyXs,
    textAlign: 'center',
    color: colors.black[900],
  },
  loaderPos: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    left: horizontalScale(25),
    top: verticalScale(16),
    zIndex: 10,
  },
  addressView: {
    marginTop: verticalScale(5),
    zIndex: 1,
    flex: 1,
  },
  bodySmallBlack600: {
    ...typography.bodySmall,
    color: colors.black[600],
  },
  bodyXsBlack900: {
    ...typography.bodyXs,
    color: colors.black[900],
  },
});

export default ServiceSummary;
