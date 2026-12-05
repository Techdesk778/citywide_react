import { StyleSheet } from 'react-native';
import { AppColors } from '@/shared/theme/Colors';

export const styles = StyleSheet.create({
  container: { position: 'relative', zIndex: 4 },
  header: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.border,
  },
  menuToggle: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: AppColors.surface,
  },
  menuIcon: { color: AppColors.textSecondary },
  menuPopover: {
    position: 'absolute',
    top: 64,
    right: 20,
    width: 220,
    zIndex: 5,
    elevation: 8,
  },
});
