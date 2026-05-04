import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area 
} from 'recharts';
import { AppState } from '../types';
import { Clock, Flame, BookOpen, TrendingUp, Calendar } from 'lucide-react';
import { format } from 'date-fns';

interface DashboardProps {
  state: AppState;
}

export default function Dashboard({ state }: DashboardProps) {
  // Process session data for the chart
  const recentSessions = state.sessions.slice(-7);
  const chartData = recentSessions.map(s => ({
    name: format(new Date(s.endTime), 'EEE'),
    duration: s.duration,
  }));

  const totalTimeHours = Math.round(state.totalFocusTime / 60 * 10) / 10;

  return (
    <div className="space-y-8 pb-12">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard 
          icon={<Flame className="w-5 h-5 text-emerald-500" />}
          label="Day Streak"
          value={state.streak.toString()}
          suffix="FLAME"
        />
        <StatCard 
          icon={<Clock className="w-5 h-5 text-emerald-500" />}
          label="Focus Time"
          value={totalTimeHours.toString()}
          suffix="HOURS"
        />
        <StatCard 
          icon={<BookOpen className="w-5 h-5 text-emerald-500" />}
          label="Sessions"
          value={state.sessions.length.toString()}
          suffix="TOTAL"
        />
        <StatCard 
          icon={<TrendingUp className="w-5 h-5 text-emerald-500" />}
          label="Discipline"
          value="94"
          suffix="SCORE"
        />
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#161616] rounded-3xl p-8 shadow-sm border border-[#262626]">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-white">Focus Consistency</h3>
              <p className="text-sm text-gray-500">Your study performance over the last 7 sessions.</p>
            </div>
            <Calendar className="w-5 h-5 text-gray-700" />
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorDuration" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#262626" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  className="text-xs font-medium text-gray-500"
                  dy={10} 
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1a1a1a',
                    borderRadius: '16px', 
                    border: '1px solid #333', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.4)',
                    padding: '12px',
                    color: '#fff'
                  }}
                  itemStyle={{ color: '#10b981' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="duration" 
                  stroke="#10b981" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorDuration)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Blocked App Insights */}
        <div className="bg-[#161616] border border-[#262626] rounded-3xl p-8 text-white">
          <h3 className="text-xl font-bold mb-6">Distraction Guard</h3>
          <div className="space-y-6">
            <p className="text-sm text-gray-500">Apps currently under restriction during focus mode:</p>
            <div className="space-y-4">
              {state.blockedApps.map((app) => (
                <div key={app} className="flex items-center justify-between group">
                  <span className="text-sm font-medium text-gray-300">{app}</span>
                  <div className="h-1.5 w-24 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full w-full opacity-60 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-8 border-t border-[#262626]">
              <div className="p-4 bg-emerald-950/20 rounded-2xl flex items-start gap-4 border border-emerald-900/30">
                <ShieldAlert className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-emerald-400">System Status</h4>
                  <p className="text-xs text-emerald-500/60 mt-1 italic tracking-tight leading-relaxed">
                    "Focus is more about saying no than saying yes."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, suffix }: { icon: React.ReactNode, label: string, value: string, suffix: string }) {
  return (
    <div className="bg-[#161616] p-6 rounded-2xl shadow-sm border border-[#262626] flex items-start justify-between group hover:border-emerald-500/50 transition-colors">
      <div className="space-y-1">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest leading-none">{label}</p>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-white leading-tight">{value}</span>
          <span className="text-[10px] font-black text-gray-600 tracking-tighter uppercase">{suffix}</span>
        </div>
      </div>
      <div className="p-2 bg-[#1a1a1a] rounded-lg border border-[#333] group-hover:bg-emerald-500/10 transition-colors">{icon}</div>
    </div>
  );
}

function ShieldAlert({ className }: { className?: string }) {
  return <TrendingUp className={className} />;
}
