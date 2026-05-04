import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutDashboard, Timer as TimerIcon, Settings, User, Bell, Search } from 'lucide-react';
import { storage } from './lib/storage';
import { AppState } from './types';
import Dashboard from './components/Dashboard';
import FocusRoom from './components/FocusRoom';
import { cn } from './lib/utils';

type View = 'dashboard' | 'focus' | 'settings';

export default function App() {
  const [view, setView] = useState<View>('dashboard');
  const [state, setState] = useState<AppState>(storage.get());

  const refreshState = () => {
    setState(storage.get());
  };

  const handleSessionComplete = () => {
    refreshState();
    setView('dashboard');
  };

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] font-sans selection:bg-emerald-500 selection:text-white text-[#e5e5e5]">
      {/* Sidebar Navigation */}
      <nav className="w-20 md:w-64 border-r border-[#262626] bg-[#0a0a0a] flex flex-col items-center md:items-stretch py-8 sticky top-0 h-screen">
        <div className="px-6 mb-12 flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <TimerIcon className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight hidden md:block text-white">DEEPFLOW</span>
        </div>

        <div className="flex-1 px-4 space-y-2">
          <NavItem 
            active={view === 'dashboard'} 
            onClick={() => setView('dashboard')} 
            icon={<LayoutDashboard className="w-5 h-5" />} 
            label="Dashboard" 
          />
          <NavItem 
            active={view === 'focus'} 
            onClick={() => setView('focus')} 
            icon={<TimerIcon className="w-5 h-5" />} 
            label="Focus Room" 
          />
        </div>

        <div className="px-4 mt-auto space-y-2">
          <NavItem 
            active={view === 'settings'} 
            onClick={() => setView('settings')} 
            icon={<Settings className="w-5 h-5" />} 
            label="Blocked Apps" 
          />
          <div className="p-4 flex items-center gap-3 border-t border-[#262626] mt-4 overflow-hidden">
            <div className="w-10 h-10 bg-[#1a1a1a] rounded-full flex items-center justify-center flex-shrink-0 border border-[#363636]">
              <User className="w-5 h-5 text-gray-500" />
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-bold truncate text-white">Alex</p>
              <p className="text-xs text-gray-500 uppercase tracking-widest font-mono">12 DAY STREAK</p>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-[#0d0d0d]">
        <header className="h-20 bg-[#0d0d0d] border-b border-[#262626] px-8 flex items-center justify-between sticky top-0 z-10">
          <div className="relative group w-full max-w-md hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-emerald-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search sessions..." 
              className="w-full bg-[#161616] border-transparent focus:bg-[#262626] focus:border-[#363636] transition-all rounded-full pl-12 pr-4 py-2 text-sm outline-none text-white border border-[#262626]"
            />
          </div>
          
          <div className="flex items-center gap-4 ml-auto">
            <button className="p-2 text-gray-500 hover:text-white hover:bg-[#1a1a1a] rounded-full transition-all relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full border-2 border-[#0d0d0d]" />
            </button>
            <button 
              onClick={() => setView('focus')}
              className="px-6 py-2.5 bg-emerald-600 text-white rounded-full text-sm font-bold shadow-lg shadow-emerald-900/20 hover:bg-emerald-500 transform transition-all active:scale-95"
            >
              Get Productive
            </button>
          </div>
        </header>

        <div className="p-8 max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            {view === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <header className="mb-10">
                  <h2 className="text-4xl font-display font-bold tracking-tight text-white mb-2">Welcome back, Alex.</h2>
                  <p className="text-gray-500">You've studied for <span className="text-emerald-400 font-semibold">{Math.floor(state.totalFocusTime / 60)}h {state.totalFocusTime % 60}m</span> this week.</p>
                </header>
                <Dashboard state={state} />
              </motion.div>
            )}

            {view === 'focus' && (
              <motion.div
                key="focus"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="bg-[#161616] rounded-3xl p-12 shadow-2xl shadow-black/40 border border-[#262626]"
              >
                <FocusRoom onComplete={handleSessionComplete} />
              </motion.div>
            )}

            {view === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-[#161616] rounded-3xl p-12 overflow-hidden relative border border-[#262626]"
              >
                <h3 className="text-2xl font-bold mb-6 text-white leading-tight">Blocked Applications</h3>
                <div className="space-y-6">
                  <div className="p-6 bg-emerald-950/20 rounded-2xl border border-emerald-900/30">
                    <p className="text-emerald-400 font-medium mb-1">Focus Policy Active</p>
                    <p className="text-emerald-400/60 text-sm italic">"I commit to total dedication. Distractions are the enemy of mastery."</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {state.blockedApps.map(app => (
                      <div key={app} className="p-4 bg-[#1f1f1f] border border-[#333] rounded-2xl flex items-center gap-4">
                        <div className="w-10 h-10 bg-[#262626] rounded-xl flex items-center justify-center text-xs font-bold text-gray-400 border border-[#363636] uppercase">
                          {app.substring(0, 2)}
                        </div>
                        <div>
                          <p className="font-medium text-white">{app}</p>
                          <p className="text-xs text-red-500/80 font-bold uppercase tracking-wider">Hard Block</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="text-emerald-500 text-xs font-bold uppercase tracking-widest hover:text-emerald-400 transition-colors py-4 border-t border-[#262626] w-full mt-4">
                    + Add New Restriction
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}

function NavItem({ icon, label, active, onClick }: NavItemProps) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all group",
        active 
          ? "bg-[#1a1a1a] text-emerald-400 border border-[#262626]" 
          : "text-gray-500 hover:bg-[#151515] hover:text-gray-200"
      )}
    >
      <span className={cn("flex-shrink-0 transition-transform group-hover:scale-110", active ? "text-emerald-400" : "text-gray-600 group-hover:text-gray-400")}>
        {icon}
      </span>
      <span className="font-bold text-sm hidden md:block">{label}</span>
    </button>
  );
}
