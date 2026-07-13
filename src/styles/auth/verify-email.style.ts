import { StyleSheet } from 'react-native';
import { height, ResponsiveScaling, width } from '@/shared/utils/responsive';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'white',
  },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: width(8),
    paddingBottom: height(5),
    paddingTop: height(3),
  },
  iconCircle: {
    width: width(22),
    height: width(22),
    borderRadius: width(11),
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: height(3),
  },
  title: {
    fontSize: ResponsiveScaling(2.6),
    fontWeight: '700',
    color: '#111827',
    marginBottom: height(1.2),
    textAlign: 'center',
  },
  subtitle: {
    fontSize: ResponsiveScaling(1.65),
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: ResponsiveScaling(2.7),
    marginBottom: height(4),
    paddingHorizontal: width(4),
  },
  codeInput: {
    width: '100%',
    height: height(7.5),
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: ResponsiveScaling(1.2),
    fontSize: ResponsiveScaling(3.2),
    fontWeight: '700',
    textAlign: 'center',
    color: '#111827',
    letterSpacing: width(3),
    marginBottom: height(3),
  },
  codeInputFocused: {
    borderColor: '#3B5BDB',
    borderWidth: 2,
  },
  error: {
    fontSize: ResponsiveScaling(1.6),
    color: '#EF4444',
    marginBottom: height(1.5),
    textAlign: 'center',
  },
  resendRow: {
    flexDirection: 'row',
    marginTop: height(2.5),
    alignItems: 'center',
  },
  resendText: {
    fontSize: ResponsiveScaling(1.7),
    color: '#6B7280',
  },
  resendLink: {
    fontSize: ResponsiveScaling(1.7),
    color: '#3B5BDB',
    fontWeight: '600',
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: height(1.8),
  },
  backText: {
    fontSize: ResponsiveScaling(1.7),
    color: '#6B7280',
  },
  backLink: {
    fontSize: ResponsiveScaling(1.7),
    color: '#3B5BDB',
    fontWeight: '600',
  },
});
