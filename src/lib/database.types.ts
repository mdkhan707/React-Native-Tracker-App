export interface Profile {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string | null;
  preferred_unit: 'kg' | 'lbs';
  created_at: string;
}

export interface Exercise {
  id: string;
  name: string;
  muscle_group: string;
  category: string;
  is_custom: boolean;
  created_by: string | null;
  created_at: string;
}

export interface Workout {
  id: string;
  user_id: string;
  name: string;
  notes: string | null;
  started_at: string;
  completed_at: string | null;
  duration_seconds: number | null;
  created_at: string;
}

export interface WorkoutExercise {
  id: string;
  workout_id: string;
  exercise_id: string;
  order_index: number;
  notes: string | null;
  created_at: string;
  exercise?: Exercise;
}

export interface WorkoutSet {
  id: string;
  workout_exercise_id: string;
  set_number: number;
  reps: number | null;
  weight_kg: number | null;
  duration_seconds: number | null;
  is_completed: boolean;
  created_at: string;
}

export interface BodyWeightLog {
  id: string;
  user_id: string;
  weight_kg: number;
  logged_at: string;
  created_at: string;
}

export interface WorkoutWithExercises extends Workout {
  workout_exercises: (WorkoutExercise & {
    sets: WorkoutSet[];
  })[];
}
