import { useEffect, useState } from 'react';
import { useSupabaseClient } from '@/lib/useSupabaseClient';
import type { Exercise } from '@/lib/database.types';

export function useExercises() {
  const supabase = useSupabaseClient();
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchExercises();
  }, []);

  const fetchExercises = async () => {
    setIsLoading(true);
    setError('');
    try {
      const { data, error: fetchError } = await supabase
        .from('exercises')
        .select('*')
        .order('muscle_group')
        .order('name');

      if (fetchError) throw fetchError;
      setExercises(data ?? []);
    } catch (err: any) {
      setError(err.message ?? 'Failed to load exercises.');
    } finally {
      setIsLoading(false);
    }
  };

  const muscleGroups = ['All', ...Array.from(new Set(exercises.map((e) => e.muscle_group)))];

  const filterByMuscleGroup = (group: string) => {
    if (group === 'All') return exercises;
    return exercises.filter((e) => e.muscle_group === group);
  };

  const search = (query: string) => {
    const q = query.toLowerCase().trim();
    if (!q) return exercises;
    return exercises.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.muscle_group.toLowerCase().includes(q),
    );
  };

  return { exercises, isLoading, error, muscleGroups, filterByMuscleGroup, search };
}
