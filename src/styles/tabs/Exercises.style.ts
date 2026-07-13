import { StyleSheet } from 'react-native';
import { height, ResponsiveScaling, width } from '@/shared/utils/responsive';

export const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F3F4F6' },
  header: { backgroundColor: '#fff', paddingHorizontal: width(5), paddingTop: height(2), paddingBottom: height(1.5) },
  title: { fontSize: ResponsiveScaling(2.5), fontWeight: '700', color: '#111827', marginBottom: height(1.5) },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F3F4F6', borderRadius: ResponsiveScaling(1), paddingHorizontal: width(3), height: height(5.5), gap: width(2) },
  searchInput: { flex: 1, fontSize: ResponsiveScaling(1.7), color: '#111827', letterSpacing: 0 },
  categoryScroll: { paddingHorizontal: width(5), paddingVertical: height(1.5), gap: width(2) },
  categoryChip: { paddingHorizontal: width(4), height: height(4), borderRadius: ResponsiveScaling(2), backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#E5E7EB', marginRight: width(2) },
  categoryChipActive: { backgroundColor: '#3B5BDB', borderColor: '#3B5BDB' },
  categoryText: { fontSize: ResponsiveScaling(1.6), color: '#374151', fontWeight: '500' },
  categoryTextActive: { color: '#fff' },
  list: { paddingHorizontal: width(5), paddingTop: height(1) },
  exerciseCard: { backgroundColor: '#fff', borderRadius: ResponsiveScaling(1.5), padding: width(4), marginBottom: height(1.2), flexDirection: 'row', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  exerciseIconBox: { width: width(12), height: width(12), borderRadius: ResponsiveScaling(1.2), backgroundColor: '#EEF2FF', alignItems: 'center', justifyContent: 'center', marginRight: width(3) },
  exerciseName: { fontSize: ResponsiveScaling(1.8), fontWeight: '600', color: '#111827' },
  exerciseMuscle: { fontSize: ResponsiveScaling(1.4), color: '#6B7280', marginTop: height(0.3) },
  exerciseBadge: { marginLeft: 'auto', backgroundColor: '#EEF2FF', borderRadius: ResponsiveScaling(0.8), paddingHorizontal: width(2.5), paddingVertical: height(0.5) },
  exerciseBadgeText: { fontSize: ResponsiveScaling(1.3), color: '#3B5BDB', fontWeight: '600' },
});
