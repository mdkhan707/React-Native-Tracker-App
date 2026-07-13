import { StyleSheet } from 'react-native';
import { height, ResponsiveScaling, width } from '@/shared/utils/responsive';

export const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F3F4F6' },
  scroll: { flexGrow: 1, paddingBottom: height(3) },
  topSection: { backgroundColor: '#fff', alignItems: 'center', paddingTop: height(3), paddingBottom: height(2.5) },
  avatarCircle: { width: width(22), height: width(22), borderRadius: width(11), backgroundColor: '#3B5BDB', alignItems: 'center', justifyContent: 'center', marginBottom: height(1.5) },
  avatarText: { fontSize: ResponsiveScaling(3.5), fontWeight: '700', color: '#fff' },
  userName: { fontSize: ResponsiveScaling(2.4), fontWeight: '700', color: '#111827' },
  userEmail: { fontSize: ResponsiveScaling(1.6), color: '#6B7280', marginTop: height(0.3) },
  statsRow: { flexDirection: 'row', backgroundColor: '#fff', marginTop: height(0.2), paddingVertical: height(2), borderTopWidth: 1, borderTopColor: '#F3F4F6' },
  statItem: { flex: 1, alignItems: 'center', borderRightWidth: 1, borderRightColor: '#F3F4F6' },
  statValue: { fontSize: ResponsiveScaling(2.2), fontWeight: '700', color: '#111827' },
  statLabel: { fontSize: ResponsiveScaling(1.3), color: '#9CA3AF', marginTop: height(0.3) },
  menuSection: { marginTop: height(2), marginHorizontal: width(5), backgroundColor: '#fff', borderRadius: ResponsiveScaling(1.5), overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: width(4), paddingVertical: height(1.8), borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  menuIconBox: { width: width(9), height: width(9), borderRadius: ResponsiveScaling(1), alignItems: 'center', justifyContent: 'center', marginRight: width(3) },
  menuLabel: { fontSize: ResponsiveScaling(1.8), color: '#111827', fontWeight: '500', flex: 1 },
  menuLabelDanger: { color: '#EF4444' },
});
