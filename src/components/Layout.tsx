import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Dumbbell, 
  Target, 
  MessageSquare, 
  Settings, 
  Activity, 
  Menu, 
  X 
} from 'lucide-react';
import { cn } from '../lib/utils';

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
}

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'workouts', label: 'Workouts', icon: Dumbbell },
  { id: 'goals', label: 'Goals', icon: Target },
  { id: 'coach', label: 'AI Coach', icon: MessageSquare },
];

export function Layout({ children, activeTab, setActiveTab }: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  return (
    <div className="flex h-screen bg-[#F8FAFC] text-slate-900 overflow-hidden font-sans">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-24 bg-white border-r border-slate-200 flex flex-col items-center py-8 gap-10 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-emerald-200">
          V
        </div>

        <nav className="flex flex-col gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsSidebarOpen(false);
              }}
              title={item.label}
              className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 group relative",
                activeTab === item.id 
                  ? "bg-emerald-50 text-emerald-600 shadow-sm" 
                  : "text-slate-400 hover:bg-slate-50 hover:text-slate-600"
              )}
            >
              <item.icon size={22} className={cn(
                "transition-colors",
                activeTab === item.id ? "text-emerald-500" : "group-hover:text-slate-600"
              )} />
              {activeTab === item.id && (
                <motion.div 
                  layoutId="indicator"
                  className="absolute -right-[17px] w-1.5 h-6 bg-emerald-500 rounded-l-full"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-6 flex flex-col items-center">
          <button className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-colors">
            <Settings size={20} />
          </button>
          <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden p-0.5">
            <div className="w-full h-full bg-slate-300 rounded-full"></div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <header className="h-16 border-b border-slate-200 bg-white/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-30 lg:hidden">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-slate-600">
            <Menu size={24} />
          </button>
          <div className="font-bold flex items-center gap-2">
             <Activity className="text-emerald-500" size={20} />
             Vitality
          </div>
          <div className="w-10"></div>
        </header>

        <div className="flex-1 overflow-y-auto w-full">
           <div className="max-w-6xl mx-auto p-10 lg:p-12">
             {children}
           </div>
        </div>
      </main>
    </div>
  );
}
