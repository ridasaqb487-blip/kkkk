import React from 'react';
import { motion } from 'motion/react';
import { 
  Plus, 
  TrendingUp, 
  Flame, 
  Footprints, 
  Droplets,
  Calendar,
  ChevronRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { cn } from '../lib/utils';

const weeklySteps = [
  { day: 'Mon', steps: 8400 },
  { day: 'Tue', steps: 10200 },
  { day: 'Wed', steps: 9100 },
  { day: 'Thu', steps: 12500 },
  { day: 'Fri', steps: 7800 },
  { day: 'Sat', steps: 15400 },
  { day: 'Sun', steps: 11000 },
];

const calorieData = [
  { time: '6am', val: 0 },
  { time: '9am', val: 400 },
  { time: '12pm', val: 1200 },
  { time: '3pm', val: 1600 },
  { time: '6pm', val: 2400 },
  { time: '9pm', val: 2800 },
];

export function Dashboard() {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Morning, Alex</h2>
          <p className="text-slate-500 mt-1 font-medium">
            Wednesday, October 24, 2023
          </p>
        </div>
        <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg shadow-emerald-200 transition-all flex items-center gap-2 group">
          <Plus size={20} className="group-hover:rotate-90 transition-transform" />
          Log Activity
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={Footprints} 
          label="Steps" 
          value="8,432" 
          unit="+12%"
          progress={84}
          color="emerald"
        />
        <StatCard 
          icon={Droplets} 
          label="Water" 
          value="2.1" 
          unit="L" 
          progress={65}
          color="blue"
        />
        <StatCard 
          icon={Flame} 
          label="Calories" 
          value="1,420" 
          unit="kcal" 
          progress={45}
          color="orange"
        />
        <StatCard 
          icon={Calendar} 
          label="Sleep" 
          value="7:45" 
          unit="hrs" 
          progress={90}
          color="indigo"
        />
      </div>

      {/* Main Grid Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Activity Chart Area */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 p-8 flex flex-col shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold">Weekly Activity</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-400">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Running
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-400">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-100"></span> Rest
              </div>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklySteps} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} 
                  dy={10}
                />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ 
                    borderRadius: '12px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    fontSize: '12px',
                    fontWeight: 600
                  }} 
                />
                <Bar dataKey="steps" radius={[6, 6, 0, 0]} barSize={40}>
                  {weeklySteps.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.steps > 9000 ? '#10b981' : '#f1f5f9'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Goal Sidebar */}
        <div className="bg-slate-900 rounded-3xl p-8 text-white flex flex-col justify-between shadow-xl">
          <div className="flex justify-between items-start">
            <h3 className="text-lg font-semibold">Monthly Goal</h3>
            <span className="text-emerald-400 font-mono text-sm tracking-widest">72%</span>
          </div>
          
          <div className="relative flex items-center justify-center my-6">
            <svg className="w-52 h-52 -rotate-90 transform" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" stroke="#1e293b" strokeWidth="8" fill="transparent" />
              <motion.circle 
                initial={{ strokeDashoffset: 251.2 }}
                animate={{ strokeDashoffset: 70 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                cx="50" cy="50" r="40" 
                stroke="#10b981" strokeWidth="8" fill="transparent" 
                strokeDasharray="251.2" 
                strokeLinecap="round" 
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-black">18</span>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Days Streak</span>
            </div>
          </div>

          <div className="space-y-4">
            <AchievementItem 
              title="New Record" 
              desc="10km Run in 42:30" 
              iconColor="text-emerald-400"
              bgColor="bg-emerald-500/20"
            />
            <AchievementItem 
              title="Silver Medal" 
              desc="Weekly Hydration Goal" 
              iconColor="text-blue-400"
              bgColor="bg-blue-500/20"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, unit, progress, color }: any) {
  const accentColors = {
    emerald: 'bg-emerald-500',
    blue: 'bg-blue-500',
    orange: 'bg-orange-500',
    indigo: 'bg-indigo-500',
    purple: 'bg-purple-500',
  };

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm group transition-all"
    >
      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{label}</span>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-3xl font-black text-slate-800">{value}</span>
        <span className={cn(
          "text-sm font-bold",
          color === 'emerald' ? "text-emerald-500" : "text-slate-400"
        )}>{unit}</span>
      </div>
      <div className="w-full bg-slate-100 h-1.5 rounded-full mt-4 overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={cn("h-full rounded-full", accentColors[color as keyof typeof accentColors])}
        />
      </div>
    </motion.div>
  );
}

function AchievementItem({ title, desc, iconColor, bgColor }: any) {
  return (
    <div className="flex items-center gap-4 bg-slate-800/40 p-4 rounded-2xl backdrop-blur-sm border border-white/5">
      <div className={cn("w-10 h-10 rounded-full flex items-center justify-center shrink-0", bgColor)}>
        <TrendingUp size={18} className={iconColor} />
      </div>
      <div>
        <p className="text-sm font-bold text-white">{title}</p>
        <p className="text-xs text-slate-400">{desc}</p>
      </div>
    </div>
  );
}

function IntensityItem({ label, percentage, color }: { label: string, percentage: number, color: string }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm font-medium">
        <span className="text-slate-600">{label}</span>
        <span className="text-slate-900">{percentage}%</span>
      </div>
      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
        <div className={cn("h-full", color)} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
