import React, { useEffect, useState } from 'react';
import {
  Alert, Modal, ScrollView, Text, TextInput,
  TouchableOpacity, View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useActiveWorkout } from '@/features/workouts/hooks/useActiveWorkout';
import { useExercises } from '@/features/exercises/hooks/useExercises';
import { styles } from '@/styles/tabs/Workout.style';

const QUICK_PLANS = [
  { id: '1', name: 'Push Day', icon: 'barbell-outline', bg: '#EEF2FF', color: '#3B5BDB' },
  { id: '2', name: 'Pull Day', icon: 'fitness-outline', bg: '#FEF3C7', color: '#D97706' },
  { id: '3', name: 'Leg Day', icon: 'body-outline',     bg: '#FCE7F3', color: '#DB2777' },
  { id: '4', name: 'Full Body', icon: 'flash-outline',  bg: '#D1FAE5', color: '#059669' },
];

function formatTimer(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function WorkoutScreen() {
  const {
    isActive, workoutName, exercises, sets,
    isLoading, startWorkout, addExercise,
    logSet, finishWorkout, discardWorkout,
  } = useActiveWorkout();

  const { exercises: allExercises, search, muscleGroups } = useExercises();

  // ── Timer ──────────────────────────────────────────────────────
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  useEffect(() => {
    if (!isActive) { setElapsedSeconds(0); return; }
    const id = setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [isActive]);

  // ── Exercise picker state ──────────────────────────────────────
  const [showPicker, setShowPicker] = useState(false);
  const [pickerSearch, setPickerSearch] = useState('');
  const [pickerGroup, setPickerGroup] = useState('All');

  // ── Per-exercise pending set inputs ───────────────────────────
  const [pendingSets, setPendingSets] = useState<Record<string, { reps: string; weight: string }>>({});

  const getPending = (id: string) => pendingSets[id] ?? { reps: '', weight: '' };
  const setPending = (id: string, field: 'reps' | 'weight', val: string) => {
    setPendingSets((prev) => ({ ...prev, [id]: { ...getPending(id), [field]: val } }));
  };

  // ── Actions ────────────────────────────────────────────────────
  const handleStart = (name: string) => startWorkout(name);

  const handleLogSet = (workoutExerciseId: string) => { 
    const p = getPending(workoutExerciseId);
    const reps = parseInt(p.reps);
    const weight = parseFloat(p.weight);
    if (!reps || isNaN(weight)) {
      Alert.alert('Missing values', 'Enter both reps and weight before logging.');
      return;
    }
    logSet(workoutExerciseId, reps, weight);
    setPendingSets((prev) => ({ ...prev, [workoutExerciseId]: { reps: '', weight: '' } }));
  };

  const handleAddExercise = (exerciseId: string) => {
    addExercise(exerciseId);
    setShowPicker(false);
    setPickerSearch('');
    setPickerGroup('All');
  };

  const handleFinish = () => {
    Alert.alert('Finish Workout', 'Mark this workout as complete?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Finish', onPress: () => finishWorkout() },
    ]);
  };

  const handleDiscard = () => {
    Alert.alert('Discard Workout', 'This will delete the current workout. Continue?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Discard', style: 'destructive', onPress: () => discardWorkout() },
    ]);
  };

  const pickerResults = pickerSearch.trim()
    ? search(pickerSearch)
    : pickerGroup === 'All'
      ? allExercises
      : allExercises.filter((e) => e.muscle_group === pickerGroup);

  // ── ACTIVE WORKOUT UI ─────────────────────────────────────────
  if (isActive) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Active header */}
        <View style={styles.activeHeader}>
          <Text style={styles.activeName} numberOfLines={1}>{workoutName}</Text>
          <Text style={styles.timer}>{formatTimer(elapsedSeconds)}</Text>
        </View>

        {/* Finish / Discard */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.finishBtn} onPress={handleFinish} activeOpacity={0.8}>
            <Text style={styles.finishBtnText}>Finish Workout</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.discardBtn} onPress={handleDiscard} activeOpacity={0.8}>
            <Text style={styles.discardBtnText}>Discard</Text>
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Exercise cards */}
          {exercises.map((we) => {
            const loggedSets = sets[we.id] ?? [];
            const pending = getPending(we.id);
            return (
              <View key={we.id} style={styles.exerciseCard}>
                <View style={styles.exerciseCardHeader}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.exerciseName}>{we.exercise?.name ?? 'Exercise'}</Text>
                    <Text style={styles.exerciseMuscle}>{we.exercise?.muscle_group}</Text>
                  </View>
                </View>

                {/* Column headers */}
                {loggedSets.length > 0 && (
                  <View style={styles.setHeaderRow}>
                    <Text style={[styles.setHeaderText, { width: '15%' }]}>Set</Text>
                    <Text style={[styles.setHeaderText, { flex: 1, textAlign: 'center' }]}>Reps</Text>
                    <Text style={[styles.setHeaderText, { flex: 1, textAlign: 'center' }]}>kg</Text>
                    <Text style={[styles.setHeaderText, { width: '12%' }]}> </Text>
                  </View>
                )}

                {/* Logged sets */}
                {loggedSets.map((s) => (
                  <View key={s.id} style={styles.setRow}>
                    <Text style={styles.setNumber}>{s.set_number}</Text>
                    <Text style={styles.setValue}>{s.reps}</Text>
                    <Text style={styles.setValue}>{s.weight_kg} kg</Text>
                    <View style={styles.setCheck}>
                      <Ionicons name="checkmark-circle" size={18} color="#22C55E" />
                    </View>
                  </View>
                ))}

                {/* Add set row */}
                <View style={styles.addSetRow}>
                  <TextInput
                    style={styles.setInput}
                    placeholder="Reps"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="number-pad"
                    value={pending.reps}
                    onChangeText={(v) => setPending(we.id, 'reps', v)}
                  />
                  <TextInput
                    style={styles.setInput}
                    placeholder="kg"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="decimal-pad"
                    value={pending.weight}
                    onChangeText={(v) => setPending(we.id, 'weight', v)}
                  />
                  <TouchableOpacity
                    style={styles.logBtn}
                    onPress={() => handleLogSet(we.id)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.logBtnText}>Log</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}

          {/* Add exercise button */}
          <TouchableOpacity
            style={styles.addExerciseBtn}
            onPress={() => setShowPicker(true)}
            activeOpacity={0.8}
          >
            <Ionicons name="add-circle-outline" size={20} color="#3B5BDB" />
            <Text style={styles.addExerciseBtnText}>Add Exercise</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Exercise picker modal */}
        <Modal visible={showPicker} animationType="slide" transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalSheet}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Add Exercise</Text>
                <TouchableOpacity onPress={() => setShowPicker(false)}>
                  <Ionicons name="close" size={24} color="#6B7280" />
                </TouchableOpacity>
              </View>

              <View style={styles.modalSearchBox}>
                <Ionicons name="search-outline" size={18} color="#9CA3AF" />
                <TextInput
                  style={styles.modalSearchInput}
                  placeholder="Search exercises..."
                  placeholderTextColor="#9CA3AF"
                  value={pickerSearch}
                  onChangeText={setPickerSearch}
                />
              </View>

              {/* Muscle group chips */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 8, gap: 8 }}
              >
                {muscleGroups.map((g) => (
                  <TouchableOpacity
                    key={g}
                    onPress={() => { setPickerGroup(g); setPickerSearch(''); }}
                    style={{
                      paddingHorizontal: 14, paddingVertical: 6,
                      borderRadius: 20, marginRight: 8,
                      backgroundColor: pickerGroup === g ? '#3B5BDB' : '#F3F4F6',
                    }}
                  >
                    <Text style={{ color: pickerGroup === g ? '#fff' : '#374151', fontWeight: '500', fontSize: 13 }}>
                      {g}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              {/* Exercise list */}
              <ScrollView>
                {pickerResults.map((ex) => (
                  <TouchableOpacity
                    key={ex.id}
                    style={styles.pickerItem}
                    onPress={() => handleAddExercise(ex.id)}
                    activeOpacity={0.8}
                  >
                    <View style={{ flex: 1 }}>
                      <Text style={styles.pickerItemName}>{ex.name}</Text>
                      <Text style={styles.pickerItemMuscle}>{ex.muscle_group} · {ex.category}</Text>
                    </View>
                    <Ionicons name="add-circle-outline" size={22} color="#3B5BDB" />
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    );
  }

  // ── IDLE UI ───────────────────────────────────────────────────
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        <View style={styles.header}>
          <Text style={styles.title}>Workout</Text>
          <Text style={styles.subtitle}>Choose a plan or start empty</Text>
        </View>

        {/* Start Hero */}
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Ionicons name="add-circle-outline" size={48} color="#fff" />
          </View>
          <Text style={styles.heroTitle}>Start New Workout</Text>
          <Text style={styles.heroSub}>Track your exercises in real time</Text>
          <TouchableOpacity
            style={styles.heroButton}
            activeOpacity={0.8}
            disabled={isLoading}
            onPress={() => handleStart('My Workout')}
          >
            <Text style={styles.heroButtonText}>Begin Empty Workout</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Plans */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Plans</Text>
          <View style={styles.plansGrid}>
            {QUICK_PLANS.map((plan) => (
              <TouchableOpacity
                key={plan.id}
                style={styles.planCard}
                activeOpacity={0.8}
                disabled={isLoading}
                onPress={() => handleStart(plan.name)}
              >
                <View style={[styles.planIconBox, { backgroundColor: plan.bg }]}>
                  <Ionicons name={plan.icon as any} size={24} color={plan.color} />
                </View>
                <Text style={styles.planName}>{plan.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
