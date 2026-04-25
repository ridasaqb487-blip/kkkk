import React from 'react';
import { motion } from 'motion/react';
import { 
  History, 
  Search, 
  Filter, 
  MapPin, 
  Timer, 
  Zap,
  MoreVertical,
  Dumbbell
} from 'lucide-react';
import { cn } from '../lib/utils';
import { WorkoutType } from '../types';

const workouts = [
  { id: '1', type: WorkoutType.RUNNING, duration: 45, calories: 420, date: 'Today, 08:30 AM', intensity: 'High', location: 'Central Park' },
  { id: '2', type: WorkoutType.STRENGTH, duration: 60, calories: 350, date: 'Yesterday, 05:45 PM', intensity: 'Moderate', location: 'Home Gym' },
  { id: '3', type: WorkoutType.CYCLING, duration: 30, calories: 280, date: 'Oct 23, 07:15 AM', intensity: 'Moderate', location: 'Bike Path' },
  { id: '4', type: WorkoutType.YOGA, duration: 50, calories: 180, date: 'Oct 22, 06:00 PM', intensity: 'Low', location: 'Studio Zen' },
  { id: '5', type: WorkoutType.SWIMMING, duration: 40, calories: 510, date: 'Oct 21, 09:00 AM', intensity: 'High', location: 'City Pool' },
];

export function WorkoutLog() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Workout History</h2>
          <p className="text-slate-500">Track your performance and consistency over time.</p>
        </div>
        <div className="flex gap-2">
           <div className="relative flex-1 md:w-64">
             <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
             <input 
               type="text" 
               placeholder="Search workouts..." 
               className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 transition-all outline-none"
             />
           </div>
           <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-all">
             <Filter size={20} />
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {workouts.map((workout, index) => (
          <motion.div
            key={workout.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-geometric transition-all flex flex-col md:flex-row md:items-center gap-8"
          >
            <div className={cn(
              "w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-105",
              workout.intensity === 'High' ? "bg-orange-50 text-orange-500" :
              workout.intensity === 'Moderate' ? "bg-emerald-50 text-emerald-500" :
              "bg-blue-50 text-blue-500"
            )}>
               <Dumbbell size={32} />
            </div>

            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xl font-bold text-slate-900 tracking-tight">{workout.type}</h4>
                <button className="p-1.5 text-slate-300 hover:text-slate-600 md:hidden bg-slate-50 rounded-lg">
                  <MoreVertical size={20} />
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                  <History size={14} /> {workout.date}
                </span>
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                  <MapPin size={14} /> {workout.location}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-10">
              <div className="text-center">
                 <div className="text-[10px] font-bold uppercase tracking-widest text-slate-300 mb-1">Duration</div>
                 <div className="text-xl font-black text-slate-800">{workout.duration} <span className="text-xs font-medium text-slate-400 lowercase">min</span></div>
              </div>
              <div className="text-center">
                 <div className="text-[10px] font-bold uppercase tracking-widest text-slate-300 mb-1">Burned</div>
                 <div className="text-xl font-black text-slate-800">{workout.calories} <span className="text-xs font-medium text-slate-400 lowercase">kcal</span></div>
              </div>
              <div className="hidden lg:flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-slate-50 text-slate-400 border border-slate-100">
                {workout.intensity}
              </div>
            </div>

            <button className="hidden md:block p-2 text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all">
              <MoreVertical size={24} />
            </button>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-center pt-4">
        <button className="text-slate-500 font-medium hover:text-emerald-600 transition-colors">
          View all workout history
        </button>
      </div>
    </div>
  );
}
