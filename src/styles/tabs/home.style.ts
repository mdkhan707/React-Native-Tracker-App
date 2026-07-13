import { StyleSheet } from 'react-native';
import { height, ResponsiveScaling, width } from '@/shared/utils/responsive';

export const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F3F4F6' },
  scroll: { flexGrow: 1, paddingBottom: height(3) },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: width(5),
    paddingTop: height(2),
    paddingBottom: height(1.5),
    backgroundColor: '#ffffff',
  },
  greeting: { fontSize: ResponsiveScaling(1.6), color: '#6B7280' },
  userName: { fontSize: ResponsiveScaling(2.2), fontWeight: '700', color: '#111827', marginTop: height(0.3) },
  avatarCircle: { width: width(10), height: width(10), borderRadius: width(5), backgroundColor: '#3B5BDB', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: ResponsiveScaling(1.8) },

  statsRow: { flexDirection: 'row', paddingHorizontal: width(4), paddingVertical: height(2), gap: width(3) },
  statCard: { flex: 1, backgroundColor: '#ffffff', borderRadius: ResponsiveScaling(1.5), paddingVertical: height(1.8), alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  statValue: { fontSize: ResponsiveScaling(2.4), fontWeight: '700', color: '#111827', marginTop: height(0.5) },
  statLabel: { fontSize: ResponsiveScaling(1.4), color: '#9CA3AF', marginTop: height(0.3) },

  section: { paddingHorizontal: width(5), marginBottom: height(2.5) },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: height(1.5) },
  sectionTitle: { fontSize: ResponsiveScaling(2), fontWeight: '700', color: '#111827' },
  seeAll: { fontSize: ResponsiveScaling(1.6), color: '#3B5BDB', fontWeight: '500' },

  startBanner: { marginHorizontal: width(5), marginBottom: height(2.5), backgroundColor: '#3B5BDB', borderRadius: ResponsiveScaling(2), padding: width(5), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  startBannerTitle: { fontSize: ResponsiveScaling(2), fontWeight: '700', color: '#fff' },
  startBannerSub: { fontSize: ResponsiveScaling(1.5), color: '#C7D2FE', marginTop: height(0.3) },
  startButton: { backgroundColor: '#fff', borderRadius: ResponsiveScaling(1), paddingHorizontal: width(4), paddingVertical: height(1) },
  startButtonText: { color: '#3B5BDB', fontWeight: '700', fontSize: ResponsiveScaling(1.6) },

  workoutCard: { backgroundColor: '#fff', borderRadius: ResponsiveScaling(1.5), padding: width(4), marginBottom: height(1.2), flexDirection: 'row', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  workoutIconBox: { width: width(12), height: width(12), borderRadius: ResponsiveScaling(1.2), backgroundColor: '#EEF2FF', alignItems: 'center', justifyContent: 'center', marginRight: width(3) },
  workoutName: { fontSize: ResponsiveScaling(1.8), fontWeight: '600', color: '#111827' },
  workoutMeta: { fontSize: ResponsiveScaling(1.4), color: '#9CA3AF', marginTop: height(0.3) },
  workoutDuration: { marginLeft: 'auto', fontSize: ResponsiveScaling(1.5), color: '#6B7280', fontWeight: '500' },
});
