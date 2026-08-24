import { StyleSheet } from "react-native";
import { typography, colors } from "@/design-system";
import { horizontalScale } from "@/utils/screenSize";

export const styles = StyleSheet.create({
  card: {
    width: '100%', // w-full
    flexDirection: 'column', // flex-col
    alignItems: 'flex-start', // items-start
    gap: 12, // gap-3 (Tailwind gap-3 ≈ 12px)
    padding: 15, // p-4
    marginBottom: 16, // mb-4
    borderRadius: 12, // rounded-xl
    borderWidth: 1, // border
  },
  h5Black900: {
    ...typography.h5,
    color: colors.black[900],
    width: horizontalScale(300)
  },
  cardSelected: {
    borderColor: colors.secondary[500], // border-green-700
    backgroundColor: colors.secondary[5], // bg-green-50
  },
  // ⚪️ Default unselected
  cardUnselected: {
    borderColor: '#d1d5db', // border-gray-300
    backgroundColor: '#ffffff',
  },
  // 🟢 Active (pressed)
  cardActive: {
    borderColor: '#047857', // border-green-700
    backgroundColor: '#ecfdf5', // bg-green-50
  },
  bodyXsBlack900Width: {
    ...typography.bodyXs,
    color: colors.black[900],
    textAlign: 'justify',
    width: horizontalScale(340),
  },
  linkSecondary500: {
    ...typography.link,
    color: colors.secondary[500],
  },
});