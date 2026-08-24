import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { Clock } from 'lucide-react-native';
import { useCallback } from 'react';
import { Store } from '../../redux/Store/store';
import { JobDetails } from '../../types/service';
import { setBookingData } from '../../redux/Reducers/bookingSlice';
import { colors, typography } from '../../design-system';
import { useBookingData, useJobDetailId } from '../../utils/reduxVar';
import { styles } from './styles';
import { horizontalScale, verticalScale } from '@/utils/screenSize';

// Fixed color palette from light to dark
const COLOR_PALETTE = [
  '#E8F8E5', // lightest
  '#D2F1CE',
  '#B9E8B4',
  '#A2DE9A',
  '#89D57F',
  '#70CB65',
  '#57C24B',
  '#3EAA35',
  '#2E8B45',
  '#1F6A32', // darkest
];

const getSequentialColor = (index: number, totalItems: number) => {
  // Use modulo to cycle through colors if there are more items than colors
  const colorIndex = index % COLOR_PALETTE.length;
  return COLOR_PALETTE[colorIndex];
};

const JobDetailsStep = ({
  service = [],
  onBack,
  onNext,
  isLoadingMore,
}: {
  service: JobDetails[];
  onBack: () => void;
  onNext: (jobSize: any) => void;
  isLoadingMore: boolean;
}) => {
  const booking_data = useBookingData();
  const job_detail_id = useJobDetailId();

  const renderItem = useCallback(
    ({ item }: { item: JobDetails }) => {
      const isSelected = item.id === job_detail_id;
      const tags = item.tags
        .replace(/[\[\]"\\]/g, '')
        .split(',')
        .map(tag => tag.trim());

      const totalMinutes = Array.isArray(item.time_blocks)
        ? item.time_blocks.reduce(
            (sum: number, block: { minutes: number }) => sum + block.minutes,
            0,
          )
        : 0;

      const timeBlocks = Array.isArray(item.time_blocks)
        ? item.time_blocks.map((block: any, index: number) => {
            return {
              ...block,
              color: getSequentialColor(index, item.time_blocks.length),
            };
          })
        : [];

      return (
        <TouchableOpacity
          key={item.id}
          style={[
            styles.card,
            isSelected ? styles.cardSelected : styles.cardDefault,
          ]}
          onPress={() => {
            onNext(item.id);
            if (item.title === 'Custom Hours') {
              Store.dispatch(
                setBookingData({
                  ...booking_data,
                  service_detail_id: item.id,
                  serve: item.title,
                  selected_jobDetail_id: item.id,
                  min_duration: null,
                  max_duration: null,
                  duration: null,
                }),
              );
            } else {
              Store.dispatch(
                setBookingData({
                  ...booking_data,
                  service_detail_id: item.id,
                  serve: item.title,
                  duration: `${item.min_duration}-${item.max_duration}`,
                  selected_jobDetail_id: item.id,
                  min_duration: item.min_duration,
                  max_duration: item.max_duration,
                }),
              );
            }
          }}
        >
          <View style={{}}>
            <View style={styles.jobSizeFlex}>
              <View
                style={{
                  width: horizontalScale(280),
                  left: horizontalScale(15),
                }}
              >
                <Text style={styles.h5Black600}>{item.title}</Text>
                <Text style={styles.bodyXsGray600}>{item.description}</Text>
              </View>
              {item.min_duration && item.max_duration ? (
                <View style={styles.durationHour}>
                  <Clock size={20} />
                  <Text style={styles.bodyXsGray600}>
                    {item.min_duration}-{item.max_duration} Hours
                  </Text>
                </View>
              ) : null}
            </View>
          </View>

          {timeBlocks.length > 0 && (
            <View>
              <View>
                <View
                  style={{
                    marginTop: verticalScale(8),
                    flexDirection: 'row',
                    height: verticalScale(25),
                  }}
                >
                  {timeBlocks.map((block, index) => {
                    const widthPercent =
                      (block.minutes / totalMinutes) * 100 + '%';

                    return (
                      <View
                        key={index}
                        style={{
                          width: widthPercent as any,
                          justifyContent: 'center',
                          alignItems: 'center',
                          backgroundColor: block.color,
                          borderWidth: 0.5,
                          borderColor: colors.secondary[500],
                        }}
                      >
                        <Text
                          style={{
                            ...typography.h6,
                            color: colors.black[900],
                          }}
                        >
                          {Math.round((block.minutes / totalMinutes) * 100)}%
                        </Text>
                      </View>
                    );
                  })}
                </View>
              </View>

              {/* Labels under progress bar */}
              <View
                style={{ alignItems: 'center', marginTop: verticalScale(10) }}
              >
                {timeBlocks.map((block, index) => (
                  <View
                    key={index}
                    style={{
                      width: horizontalScale(370),
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginBottom: verticalScale(0),
                    }}
                  >
                    {/* Color box */}
                    <View
                      style={{
                        width: horizontalScale(15),
                        height: verticalScale(15),
                        backgroundColor: block.color,
                        borderRadius: 3,
                        marginRight: horizontalScale(5),
                      }}
                    />

                    {/* Text labels */}
                    <Text style={styles.bodyXsGray600}>
                      {block.task} — {block.minutes} min
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Tags */}
          <View
            style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 }}
          >
            {tags.map((tag, index) => (
              <View
                key={index}
                style={{
                  backgroundColor: colors.secondary[20],
                  paddingHorizontal: horizontalScale(8),
                  paddingVertical: verticalScale(3),
                  marginRight: horizontalScale(6),
                  marginBottom: verticalScale(15),
                  borderRadius: 8,
                  marginHorizontal: horizontalScale(10),
                  marginVertical: verticalScale(3),
                }}
              >
                <Text style={styles.linkSecondary500}>{tag}</Text>
              </View>
            ))}
          </View>
        </TouchableOpacity>
      );
    },
    [onNext, booking_data, job_detail_id],
  );

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#F9FAFB',
        paddingBottom: verticalScale(90),
      }}
    >
      <View style={{ padding: verticalScale(18) }}>
        <View style={{ marginBottom: 20 }}>
          <Text style={styles.h3Black900}>Job Size</Text>
          <Text style={styles.bodyXsGray600}>
            Service: {booking_data?.name}
          </Text>
        </View>

        <FlatList
          data={service}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={
            isLoadingMore ? (
              <View
                style={{
                  alignItems: 'center',
                  paddingVertical: verticalScale(20),
                }}
              >
                <ActivityIndicator size="large" color={colors.primary[500]} />
              </View>
            ) : null
          }
        />
      </View>
    </View>
  );
};

export default JobDetailsStep;
