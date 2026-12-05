import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0E1115',
    paddingVertical: 64,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    maxWidth: 680,
    width: '100%',
    alignItems: 'center',
  },
  heading: {
    color: '#F3F4F6',
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 40,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  headingCompact: {
    fontSize: 25,
    lineHeight: 32,
    letterSpacing: -0.4,
  },
  subtitle: {
    color: '#9CA3AF',
    fontSize: 13.5,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 14,
    maxWidth: 460,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 28,
  },
  actionsColumn: {
    flexDirection: 'column',
    width: '100%',
  },
  fullWidthButton: {
    width: '100%',
  },
  primaryButton: {
    backgroundColor: '#1273EB',
    paddingVertical: 13,
    paddingHorizontal: 22,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1273EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 5,
  },
  primaryButtonPressed: {
    backgroundColor: '#0F62C9',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  secondaryButton: {
    backgroundColor: '#1E2126',
    borderWidth: 1,
    borderColor: '#2D3139',
    paddingVertical: 13,
    paddingHorizontal: 22,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonPressed: {
    backgroundColor: '#262A30',
  },
  secondaryButtonText: {
    color: '#D1D5DB',
    fontSize: 12.5,
    fontWeight: '500',
  },
});
