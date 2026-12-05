import { StyleSheet } from 'react-native';
import { AppColors } from '@/shared/theme/Colors';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 18,
  },
  label: {
    color: AppColors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.inputSurface,
    borderRadius: 10,
    paddingHorizontal: 14,
    height: 48,
    width: '100%',
  },
  multilineWrapper: {
    height: 104,
    alignItems: 'flex-start',
    paddingVertical: 12,
  },
  input: {
    flex: 1,
    flexShrink: 1,
    minWidth: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'transparent',
    borderWidth: 0,
    color: AppColors.text,
    fontSize: 14,
  },
  multilineInput: {
    height: '100%',
    textAlignVertical: 'top',
  },
  eyeButton: {
    paddingLeft: 10,
  },
});
