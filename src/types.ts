export enum WorkoutType {
  RUNNING = 'Running',
  CYCLING = 'Cycling',
  STRENGTH = 'Strength',
  YOGA = 'Yoga',
  SWIMMING = 'Swimming',
  WALKING = 'Walking',
  OTHER = 'Other'
}

export interface Workout {
  id: string;
  type: WorkoutType;
  duration: number; // in minutes
  calories: number;
  date: string; // ISO string
  notes?: string;
  intensity: 'Low' | 'Moderate' | 'High';
}

export interface Goal {
  id: string;
  type: 'Steps' | 'Calories' | 'Water' | 'Weight' | 'Workouts';
  target: number;
  current: number;
  unit: string;
  deadline?: string;
}

export interface DailyStats {
  date: string;
  steps: number;
  caloriesBurned: number;
  waterIntake: number; // in ml
  activeMinutes: number;
}
