import { useUser } from '@clerk/clerk-expo';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { useSupabaseClient } from '@/lib/useSupabaseClient';
import type { Workout } from '@/lib/database.types';

export interface WorkoutWithCount extends Workout {
  workout_exercises: { count: number }[];
}

export function useWorkouts() {
  const { user } = useUser();
  const supabase = useSupabaseClient();
  const [workouts, setWorkouts] = useState<WorkoutWithCount[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchWorkouts = async () => {
    if (!user) return;
    setIsLoading(true);
    setError('');
    try {
      const { data, error: fetchError } = await supabase
        .from('workouts')
        .select('*, workout_exercises(count)')
        .order('started_at', { ascending: false });

      if (fetchError) throw fetchError;
      setWorkouts((data as WorkoutWithCount[]) ?? []);
    } catch (err: any) {
      setError(err.message ?? 'Failed to load workouts.');
    } finally {
      setIsLoading(false);
    }
  };

  // Refetch every time this screen comes into focus —
  // ensures Home and History always show data after a workout is finished
  useFocusEffect(
    useCallback(() => {
      void fetchWorkouts();
    }, [user?.id]),
  );

  const completed = workouts.filter((w) => w.completed_at !== null);

  const totalDurationMinutes = Math.round(
    completed.reduce((sum, w) => sum + (w.duration_seconds ?? 0), 0) / 60,
  );

  const streak = (() => {
    if (completed.length === 0) return 0;
    const doneDates = new Set(
      completed.map((w) => new Date(w.started_at).toDateString()),
    );
    let count = 0;
    const today = new Date();
    for (let i = 0; i < 365; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      if (doneDates.has(d.toDateString())) {
        count++;
      } else {
        break;
      }
    }
    return count;
  })();

  const stats = {
    totalWorkouts: completed.length,
    totalDurationMinutes,
    streak,
  };

  return { workouts, isLoading, error, stats, refresh: fetchWorkouts };
}
