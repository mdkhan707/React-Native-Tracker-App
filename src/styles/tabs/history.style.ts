import { StyleSheet } from 'react-native';
import { height, ResponsiveScaling, width } from '@/shared/utils/responsive';

export const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F3F4F6' },
  header: { backgroundColor: '#fff', paddingHorizontal: width(5), paddingTop: height(2), paddingBottom: height(1.5) },
  title: { fontSize: ResponsiveScaling(2.5), fontWeight: '700', color: '#111827' },
  summaryRow: { flexDirection: 'row', paddingHorizontal: width(4), paddingVertical: height(2), gap: width(3) },
  summaryCard: { flex: 1, backgroundColor: '#fff', borderRadius: ResponsiveScaling(1.5), paddingVertical: height(2), alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  summaryValue: { fontSize: ResponsiveScaling(2.2), fontWeight: '700', color: '#111827', marginTop: height(0.5) },
  summaryLabel: { fontSize: ResponsiveScaling(1.3), color: '#9CA3AF', marginTop: height(0.3), textAlign: 'center' },
  listSection: { paddingHorizontal: width(5) },
  sectionTitle: { fontSize: ResponsiveScaling(1.8), fontWeight: '600', color: '#374151', marginBottom: height(1.2) },
  historyCard: { backgroundColor: '#fff', borderRadius: ResponsiveScaling(1.5), padding: width(4), marginBottom: height(1.2), flexDirection: 'row', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  historyIconBox: { width: width(11), height: width(11), borderRadius: ResponsiveScaling(1), backgroundColor: '#EEF2FF', alignItems: 'center', justifyContent: 'center', marginRight: width(3) },
  historyWorkoutName: { fontSize: ResponsiveScaling(1.8), fontWeight: '600', color: '#111827' },
  historyMeta: { fontSize: ResponsiveScaling(1.4), color: '#9CA3AF', marginTop: height(0.3) },
  historyRight: { marginLeft: 'auto', alignItems: 'flex-end' },
  historyDuration: { fontSize: ResponsiveScaling(1.6), fontWeight: '600', color: '#3B5BDB' },
  historyDate: { fontSize: ResponsiveScaling(1.3), color: '#9CA3AF', marginTop: height(0.3) },
});
