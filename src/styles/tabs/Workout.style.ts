import { StyleSheet } from 'react-native';
import { height, ResponsiveScaling, width } from '@/shared/utils/responsive';

export const styles = StyleSheet.create({
  // ── Idle state ────────────────────────────────────────────────
  safeArea: { flex: 1, backgroundColor: '#F3F4F6' },
  scroll: { flexGrow: 1, paddingBottom: height(3) },
  header: { backgroundColor: '#fff', paddingHorizontal: width(5), paddingTop: height(2), paddingBottom: height(1.5) },
  title: { fontSize: ResponsiveScaling(2.5), fontWeight: '700', color: '#111827' },
  subtitle: { fontSize: ResponsiveScaling(1.6), color: '#6B7280', marginTop: height(0.3) },
  hero: { margin: width(5), backgroundColor: '#3B5BDB', borderRadius: ResponsiveScaling(2), paddingVertical: height(4), alignItems: 'center' },
  heroIcon: { width: width(18), height: width(18), borderRadius: width(9), backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center', marginBottom: height(2) },
  heroTitle: { fontSize: ResponsiveScaling(2.2), fontWeight: '700', color: '#fff' },
  heroSub: { fontSize: ResponsiveScaling(1.6), color: '#C7D2FE', marginTop: height(0.5), marginBottom: height(2.5) },
  heroButton: { backgroundColor: '#fff', borderRadius: ResponsiveScaling(1), paddingHorizontal: width(10), paddingVertical: height(1.5) },
  heroButtonText: { color: '#3B5BDB', fontWeight: '700', fontSize: ResponsiveScaling(1.8) },
  section: { paddingHorizontal: width(5), marginBottom: height(2) },
  sectionTitle: { fontSize: ResponsiveScaling(2), fontWeight: '700', color: '#111827', marginBottom: height(1.5) },
  plansGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: width(3) },
  planCard: { width: (width(100) - width(10) - width(3)) / 2, backgroundColor: '#fff', borderRadius: ResponsiveScaling(1.5), padding: width(4), shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  planIconBox: { width: width(10), height: width(10), borderRadius: ResponsiveScaling(1), alignItems: 'center', justifyContent: 'center', marginBottom: height(1) },
  planName: { fontSize: ResponsiveScaling(1.7), fontWeight: '600', color: '#111827' },
  planExercises: { fontSize: ResponsiveScaling(1.4), color: '#9CA3AF', marginTop: height(0.3) },

  // ── Active workout state ───────────────────────────────────────
  activeHeader: { backgroundColor: '#fff', paddingHorizontal: width(5), paddingTop: height(2), paddingBottom: height(1.5), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  activeName: { fontSize: ResponsiveScaling(2.2), fontWeight: '700', color: '#111827', flex: 1 },
  timer: { fontSize: ResponsiveScaling(2), fontWeight: '600', color: '#3B5BDB', marginLeft: width(3) },
  actionRow: { flexDirection: 'row', paddingHorizontal: width(5), paddingVertical: height(1.5), gap: width(3) },
  finishBtn: { flex: 1, backgroundColor: '#3B5BDB', borderRadius: ResponsiveScaling(1), paddingVertical: height(1.5), alignItems: 'center' },
  finishBtnText: { color: '#fff', fontWeight: '700', fontSize: ResponsiveScaling(1.8) },
  discardBtn: { paddingHorizontal: width(4), paddingVertical: height(1.5), borderRadius: ResponsiveScaling(1), borderWidth: 1, borderColor: '#E5E7EB', alignItems: 'center' },
  discardBtnText: { color: '#EF4444', fontWeight: '600', fontSize: ResponsiveScaling(1.7) },

  exerciseCard: { backgroundColor: '#fff', marginHorizontal: width(5), marginBottom: height(1.5), borderRadius: ResponsiveScaling(1.5), overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  exerciseCardHeader: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: width(4), paddingVertical: height(1.5), borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  exerciseName: { flex: 1, fontSize: ResponsiveScaling(1.9), fontWeight: '700', color: '#111827' },
  exerciseMuscle: { fontSize: ResponsiveScaling(1.5), color: '#9CA3AF', marginRight: width(2) },

  setHeaderRow: { flexDirection: 'row', paddingHorizontal: width(4), paddingVertical: height(0.8), backgroundColor: '#F9FAFB' },
  setHeaderText: { fontSize: ResponsiveScaling(1.4), fontWeight: '600', color: '#9CA3AF', textTransform: 'uppercase' },

  setRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: width(4), paddingVertical: height(1), borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  setNumber: { fontSize: ResponsiveScaling(1.6), fontWeight: '700', color: '#3B5BDB', width: width(8) },
  setValue: { flex: 1, fontSize: ResponsiveScaling(1.6), color: '#111827', textAlign: 'center' },
  setCheck: { width: width(7), alignItems: 'flex-end' },

  addSetRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: width(4), paddingVertical: height(1.2), gap: width(2) },
  setInput: { flex: 1, height: height(4.5), borderWidth: 1, borderColor: '#E5E7EB', borderRadius: ResponsiveScaling(0.8), textAlign: 'center', fontSize: ResponsiveScaling(1.7), color: '#111827', backgroundColor: '#F9FAFB' },
  logBtn: { backgroundColor: '#3B5BDB', borderRadius: ResponsiveScaling(0.8), paddingHorizontal: width(4), height: height(4.5), justifyContent: 'center', alignItems: 'center' },
  logBtnText: { color: '#fff', fontWeight: '700', fontSize: ResponsiveScaling(1.6) },

  addExerciseBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginHorizontal: width(5), marginVertical: height(1.5), paddingVertical: height(1.8), borderWidth: 1.5, borderColor: '#3B5BDB', borderRadius: ResponsiveScaling(1.2), borderStyle: 'dashed', gap: width(2) },
  addExerciseBtnText: { color: '#3B5BDB', fontWeight: '600', fontSize: ResponsiveScaling(1.8) },

  // ── Exercise picker modal ──────────────────────────────────────
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalSheet: { backgroundColor: '#fff', borderTopLeftRadius: ResponsiveScaling(2.5), borderTopRightRadius: ResponsiveScaling(2.5), maxHeight: '80%' },
  modalHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: width(5), paddingVertical: height(2), borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  modalTitle: { fontSize: ResponsiveScaling(2.2), fontWeight: '700', color: '#111827' },
  modalSearchBox: { flexDirection: 'row', alignItems: 'center', margin: width(5), backgroundColor: '#F3F4F6', borderRadius: ResponsiveScaling(1), paddingHorizontal: width(3), height: height(5.5), gap: width(2) },
  modalSearchInput: { flex: 1, fontSize: ResponsiveScaling(1.7), color: '#111827' },
  pickerItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: width(5), paddingVertical: height(1.5), borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  pickerItemName: { fontSize: ResponsiveScaling(1.8), fontWeight: '600', color: '#111827', flex: 1 },
  pickerItemMuscle: { fontSize: ResponsiveScaling(1.5), color: '#9CA3AF' },
});
