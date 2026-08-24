import { StyleSheet, StatusBar } from "react-native";
import { verticalScale, horizontalScale } from "../../../utils/screenSize";
import { colors, typography } from "../../../design-system";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrow: {
    padding: verticalScale(10),
  },
  backBtn: {
    width: horizontalScale(45),
    height: verticalScale(45),
    backgroundColor: colors.gray[100],
    alignItems: 'center',
    borderRadius: 30,
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: verticalScale(15),
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginTop: StatusBar.currentHeight,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: horizontalScale(15),
  },
  backText: {
    color: '#0077ff',
    marginLeft: horizontalScale(6),
  },
  headerTitle: {
    ...typography.h6,
    color: colors.secondary[500]
  },
  agendaList: {
    padding: verticalScale(15),
  },
  timelineContainer: {
    backgroundColor: 'white',
    padding: verticalScale(15),
    marginBottom: verticalScale(15),
    borderRadius: 10,
    elevation: 2,
  },
  dayDateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScale(15),
    paddingBottom: verticalScale(10),
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  dayDateContainer: {
    alignItems: 'center',
  },
  dayText: {
   ...typography.h4,
   color: colors.black[900],
  },
  dateText: {
    ...typography.h1,
    color: colors.secondary[500]
  },
  bookingStatement: {
    ...typography.h6,
    color: colors.black[900]
  },
  timeline: {
    marginLeft: horizontalScale(-10),
  },
  hourRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: verticalScale(70),
    borderBottomColor: '#f0f0f0',
  },
  currentHour: {
    backgroundColor: colors.secondary[10],
  },
  hourText: {
    width: horizontalScale(65),
    textAlign: 'right',
    paddingRight: horizontalScale(10),
    fontSize: 12,
    color: '#666',
  },
  currentHourText: {
    fontWeight: 'bold',
    color: '#0077ff',
  },
  emptySlot: {
    flex: 1,
    height: verticalScale(25),
  },
  bookingSlot: {
    flex: 1,
    backgroundColor: colors.secondary[20],
    padding: 5,
    gap: 0,
    borderRadius: 6,
    borderLeftWidth: 3,
    borderLeftColor: colors.secondary[500],
  },
  highUrgency: {
    backgroundColor: '#ffe6e6',
    borderLeftColor: '#ff4d4f',
  },
  mediumUrgency: {
    backgroundColor: '#fff5e6',
    borderLeftColor: '#faad14',
  },
  bookingTitle: {
    ...typography.link,
    color: colors.secondary[500],
    marginBottom: 2,
  },
  bookingTime: {
    ...typography.bodyXs,
    color: colors.secondary[500],
    marginBottom: 2,
  },
  bookingAddress: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  urgencyText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  highUrgencyText: {
    color: '#ff4d4f',
  },
  mediumUrgencyText: {
    color: '#faad14',
  },
  emptyDate: {
    flex: 1,
    padding: 20,
    borderRadius: 10,
    backgroundColor: '#f9f9f9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailsOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  detailsCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    width: '90%',
    maxWidth: 400,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  detailsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    flex: 1,
  },
  value: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
    flex: 2,
    textAlign: 'right',
  },
  statusCompleted: {
    color: '#2e7d32',
  },
  statusPending: {
    color: '#ed6c02',
  },
  statusOther: {
    color: '#0077ff',
  },
  urgencyHigh: {
    color: '#d32f2f',
  },
  urgencyMedium: {
    color: '#f57c00',
  },
  urgencyLow: {
    color: '#1976d2',
  },
  closeButton: {
    marginTop: 20,
    backgroundColor: colors.secondary[500],
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});