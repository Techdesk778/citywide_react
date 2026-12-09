import { StyleSheet } from 'react-native';
import { AppColors } from '@/shared/theme/Colors';

export const kycStyles = StyleSheet.create({
  verificationProgressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  verificationStep: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 12,
    borderTopColor: AppColors.border,
    borderTopWidth: 1,
  },
  verificationStepIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: AppColors.inputSurface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verificationStepIconComplete: { backgroundColor: AppColors.successSurface },
  verificationCompleteText: { color: AppColors.successText },
  buttonDisabled: { opacity: 0.5 },
  mobileVerificationProgressHeader: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
  },
  mobileVerificationStep: { flexWrap: 'wrap', justifyContent: 'center' },
  mobileVerificationStatus: { width: '100%', textAlign: 'center' },
  cameraFrame: {
    width: '100%',
    height: 300,
    overflow: 'hidden',
    borderRadius: 14,
    marginTop: 14,
    backgroundColor: AppColors.inputSurface,
  },
  camera: { flex: 1 },
});
