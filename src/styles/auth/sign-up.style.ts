import { StyleSheet } from 'react-native';
import { height, ResponsiveScaling, width } from '@/shared/utils/responsive';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'white',
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: height(4),
  },

  // ── Logo Section ──────────────────────────────────────────────
  logoContainer: {
    alignItems: 'center',
    marginBottom: height(3),
  },
  logoCircle: {
    width: width(16),
    height: width(16),
    borderRadius: width(8),
    backgroundColor: '#E8ECFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: height(1.5),
  },
  appName: {
    fontSize: ResponsiveScaling(2.8),
    fontWeight: '700',
    color: '#111827',
  },
  tagline: {
    fontSize: ResponsiveScaling(1.8),
    color: '#6B7280',
    textAlign: 'center',
    marginTop: height(0.8),
    lineHeight: ResponsiveScaling(2.8),
  },

  // ── Form ──────────────────────────────────────────────────────
  formContainer: {
    width: width(90),
  },
  formTitle: {
    fontSize: ResponsiveScaling(2.5),
    fontWeight: '700',
    color: '#111827',
    marginBottom: height(2.5),
  },
  label: {
    fontSize: ResponsiveScaling(1.7),
    color: '#374151',
    fontWeight: '500',
    marginBottom: height(0.8),
  },
  inputSpacing: {
    marginBottom: height(2),
  },

  errorText: {
    fontSize: ResponsiveScaling(1.6),
    color: '#EF4444',
    marginBottom: height(1.5),
  },

  // ── Divider ───────────────────────────────────────────────────
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: height(2),
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  dividerText: {
    marginHorizontal: width(3),
    color: '#9CA3AF',
    fontSize: ResponsiveScaling(1.6),
  },

  // ── Bottom ────────────────────────────────────────────────────
  bottomText: {
    marginTop: height(3),
    fontSize: ResponsiveScaling(1.7),
    color: '#6B7280',
  },
  signInLink: {
    color: '#3B5BDB',
    fontWeight: '600',
  },
  footer: {
    marginTop: height(2),
    fontSize: ResponsiveScaling(1.5),
    color: '#9CA3AF',
  },
});
