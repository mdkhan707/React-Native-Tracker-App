import { useUser } from '@clerk/clerk-expo';
import { useState } from 'react';
import { useSupabaseClient } from '@/lib/useSupabaseClient';
import type { WorkoutExercise, WorkoutSet } from '@/lib/database.types';

export function useActiveWorkout() {
  const { user } = useUser();
  const supabase = useSupabaseClient();

  const [workoutId, setWorkoutId] = useState<string | null>(null);
  const [workoutName, setWorkoutName] = useState('');
  const [workoutStartTime, setWorkoutStartTime] = useState<number | null>(null);
  const [exercises, setExercises] = useState<WorkoutExercise[]>([]);
  const [sets, setSets] = useState<Record<string, WorkoutSet[]>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const isActive = workoutId !== null;

  // ── Start a new workout session ──────────────────────────────
  const startWorkout = async (name: string) => {
    if (!user) return;
    setIsLoading(true);
    setError('');
    try {
      const now = new Date();
      const { data, error: insertError } = await supabase
        .from('workouts')
        .insert({ user_id: user.id, name, started_at: now.toISOString() })
        .select()
        .single();

      if (insertError) throw insertError;
      setWorkoutId(data.id);
      setWorkoutName(data.name);
      setWorkoutStartTime(now.getTime());
      setExercises([]);
      setSets({});
    } catch (err: any) {
      setError(err.message ?? 'Failed to start workout.');
    } finally {
      setIsLoading(false);
    }
  };

  // ── Add an exercise to the current workout ───────────────────
  const addExercise = async (exerciseId: string) => {
    if (!workoutId) return;
    setIsLoading(true);
    try {
      const { data, error: insertError } = await supabase
        .from('workout_exercises')
        .insert({
          workout_id: workoutId,
          exercise_id: exerciseId,
          order_index: exercises.length,
        })
        .select('*, exercise:exercises(*)')
        .single();

      if (insertError) throw insertError;
      setExercises((prev) => [...prev, data]);
      setSets((prev) => ({ ...prev, [data.id]: [] }));
    } catch (err: any) {
      setError(err.message ?? 'Failed to add exercise.');
    } finally {
      setIsLoading(false);
    }
  };

  // ── Log a set for an exercise ─────────────────────────────────
  const logSet = async (
    workoutExerciseId: string,
    reps: number,
    weightKg: number,
  ) => {
    const currentSets = sets[workoutExerciseId] ?? [];
    try {
      const { data, error: insertError } = await supabase
        .from('sets')
        .insert({
          workout_exercise_id: workoutExerciseId,
          set_number: currentSets.length + 1,
          reps,
          weight_kg: weightKg,
          is_completed: true,
        })
        .select()
        .single();

      if (insertError) throw insertError;
      setSets((prev) => ({
        ...prev,
        [workoutExerciseId]: [...(prev[workoutExerciseId] ?? []), data],
      }));
    } catch (err: any) {
      setError(err.message ?? 'Failed to log set.');
    }
  };

  // ── Finish the workout ────────────────────────────────────────
  const finishWorkout = async () => {
    if (!workoutId) return;
    setIsLoading(true);
    try {
      const completedAt = new Date().toISOString();
      const durationSeconds = workoutStartTime
        ? Math.round((Date.now() - workoutStartTime) / 1000)
        : null;

      const { error: updateError } = await supabase
        .from('workouts')
        .update({ completed_at: completedAt, duration_seconds: durationSeconds })
        .eq('id', workoutId);

      if (updateError) throw updateError;

      setWorkoutId(null);
      setWorkoutName('');
      setWorkoutStartTime(null);
      setExercises([]);
      setSets({});
    } catch (err: any) {
      setError(err.message ?? 'Failed to finish workout.');
    } finally {
      setIsLoading(false);
    }
  };

  // ── Discard the workout ───────────────────────────────────────
  const discardWorkout = async () => {
    if (!workoutId) return;
    await supabase.from('workouts').delete().eq('id', workoutId);
    setWorkoutId(null);
    setWorkoutName('');
    setExercises([]);
    setSets({});
  };

  return {
    isActive,
    workoutId,
    workoutName,
    exercises,
    sets,
    isLoading,
    error,
    startWorkout,
    addExercise,
    logSet,
    finishWorkout,
    discardWorkout,
  };
}
