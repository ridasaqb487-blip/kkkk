import React from 'react';
import { motion } from 'motion/react';
import { 
  Plus, 
  Target, 
  CheckCircle2, 
  Clock, 
  Trophy,
  ArrowRight,
  TrendingDown
} from 'lucide-react';
import { cn } from '../lib/utils';

const goals = [
  { id: '1', type: 'Steps', target: 10000, current: 8432, unit: 'steps', color: 'emerald', deadline: 'Today' },
  { id: '2', type: 'Calories', target: 2000, current: 1240, unit: 'kcal', color: 'orange', deadline: 'Today' },
  { id: '3', type: 'Weight', target: 75, current: 78.5, unit: 'kg', color: 'blue', deadline: 'Dec 01, 2026' },
  { id: '4', type: 'Workouts', target: 20, current: 12, unit: 'sessions', color: 'purple', deadline: 'End of Month' },
];

export function Goals() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 text-left">Your Goals</h2>
          <p className="text-slate-500 text-left">Stay focused and track your journey to success.</p>
        </div>
        <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 transition-all shadow-lg shadow-emerald-100">
          <Plus size={20} />
          New Goal
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-700 flex items-center gap-2">
            <Clock size={20} className="text-orange-500" />
            Active Goals
          </h3>
          {goals.map((goal, index) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6 group transition-all hover:shadow-geometric"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm",
                    goal.color === 'emerald' ? "bg-emerald-50 text-emerald-600" :
                    goal.color === 'orange' ? "bg-orange-50 text-orange-600" :
                    goal.color === 'blue' ? "bg-blue-50 text-blue-600" :
                    "bg-purple-50 text-purple-600"
                  )}>
                    <Target size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 tracking-tight">{goal.type}</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Target: {goal.target.toLocaleString()}</p>
                  </div>
                </div>
                <div className="text-right">
                   <div className="text-xl font-black text-slate-800">{Math.round((goal.current / goal.target) * 100)}%</div>
                   <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Progress</div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(goal.current / goal.target) * 100}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className={cn(
                      "h-full rounded-full",
                      goal.color === 'emerald' ? "bg-emerald-500" :
                      goal.color === 'orange' ? "bg-orange-500" :
                      goal.color === 'blue' ? "bg-blue-500" :
                      "bg-purple-500"
                    )} 
                  />
                </div>
                <div className="flex justify-between items-center text-[11px] font-bold uppercase tracking-widest">
                  <span className="text-slate-400">
                    {goal.current.toLocaleString()} / {goal.target.toLocaleString()} {goal.unit}
                  </span>
                  <span className="text-emerald-500 flex items-center gap-1">
                    <Clock size={12} /> {goal.deadline}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="space-y-4">
           <h3 className="text-lg font-bold text-slate-700 flex items-center gap-2">
            <Trophy size={20} className="text-yellow-500" />
            Achievements
          </h3>
          <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden group">
             {/* Decorative patterns */}
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-3xl group-hover:bg-emerald-500/30 transition-colors" />
             
             <div className="relative z-10 space-y-6">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
                   <Trophy size={32} className="text-yellow-400" />
                </div>
                <div>
                  <h4 className="text-2xl font-bold mb-2">Weekend Warrior</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    You've completed 5 workouts on weekends this month! You're in the top 5% of active users.
                  </p>
                </div>
                <div className="pt-2">
                   <button className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-all text-sm">
                      View My Trophy Cabinet
                      <ArrowRight size={16} />
                   </button>
                </div>
             </div>
          </div>

          <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm">
             <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                   <TrendingDown size={20} />
                </div>
                <h4 className="font-bold text-slate-800">Weight Trend</h4>
             </div>
             <p className="text-slate-500 text-sm mb-4">
                You've lost <b>2.4 kg</b> since you started tracking. Keep going, Alex!
             </p>
             <div className="flex gap-1 h-12 items-end">
                {[4, 6, 5, 8, 3, 5, 2].map((h, i) => (
                  <div key={i} className="flex-1 bg-blue-100 rounded-sm" style={{ height: `${h * 10}%` }} />
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
