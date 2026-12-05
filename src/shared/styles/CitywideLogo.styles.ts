import { StyleSheet } from 'react-native';
import { AppColors } from '@/shared/theme/Colors';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flexShrink: 0,
  },
  navigationContainer: {
    gap: 10,
  },
  mark: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginMark: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: AppColors.primary,
  },
  navigationMark: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: AppColors.logoPrimary,
  },
  letterMark: {
    color: AppColors.text,
    fontSize: 30,
    fontWeight: 'bold',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  title: {
    color: AppColors.text,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  navigationTitle: {
    fontSize: 18,
    lineHeight: 22,
    fontWeight: 'bold',
    letterSpacing: 0,
  },
  subtitle: {
    color: AppColors.navSubtitle,
    fontSize: 15,
  },
  statusDot: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: AppColors.success,
  },
});
