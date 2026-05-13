import { Droplets, TrendingUp, TrendingDown, Gauge } from 'lucide-react';
import type { TankData } from '../data/types';

interface Props {
  tank: TankData;
}

export function TankPanel({ tank }: Props) {
  const percent = (tank.currentLevel / tank.maxCapacity) * 100;
  const color = percent > 80 ? 'text-red-400' : percent > 60 ? 'text-amber-400' : 'text-emerald-400';
  const barColor = percent > 80 ? 'bg-red-500' : percent > 60 ? 'bg-amber-500' : 'bg-emerald-500';
  const glowColor = percent > 80 ? 'shadow-red-500/30' : percent > 60 ? 'shadow-amber-500/30' : 'shadow-emerald-500/30';

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 border border-slate-700/50 shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Droplets className="w-5 h-5 text-blue-400" />
            Storage Tank Monitor
          </h2>
          <p className="text-slate-400 text-sm mt-1">Real-time capacity tracking</p>
        </div>
        <div className={`text-2xl font-bold ${color}`}>
          {percent.toFixed(1)}%
        </div>
      </div>

      {/* Tank Visualization */}
      <div className="flex items-center gap-6 mb-6">
        <div className="relative w-24 h-40 bg-slate-800 rounded-xl border-2 border-slate-600 overflow-hidden shadow-xl">
          {/* Water fill */}
          <div
            className={`absolute bottom-0 left-0 right-0 ${barColor} transition-all duration-1000 ease-out opacity-70`}
            style={{ height: `${percent}%` }}
          >
            <div className="absolute top-0 left-0 right-0 h-3 bg-white/20 animate-pulse rounded-b-full" />
          </div>
          {/* Level markers */}
          <div className="absolute inset-0 flex flex-col justify-between py-2 px-1">
            {[25, 50, 75].map(level => (
              <div key={level} className="border-t border-dashed border-slate-500/50 w-full">
                <span className="text-[8px] text-slate-500 -ml-1">{level}%</span>
              </div>
            ))}
          </div>
          {/* Capacity label */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-bold text-sm bg-slate-900/60 px-2 py-1 rounded">
              {(tank.currentLevel).toFixed(0)}L
            </span>
          </div>
        </div>

        <div className="flex-1 space-y-4">
          {/* Capacity Bar */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-400">Capacity</span>
              <span className="text-white font-mono">{(tank.currentLevel).toFixed(0)}L / {tank.maxCapacity.toLocaleString()}L</span>
            </div>
            <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
              <div
                className={`h-full ${barColor} rounded-full transition-all duration-1000 shadow-lg ${glowColor}`}
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-800/60 rounded-lg p-3 border border-slate-700/30">
              <div className="flex items-center gap-2 text-emerald-400 text-xs mb-1">
                <TrendingUp className="w-3 h-3" /> Inflow Rate
              </div>
              <p className="text-white font-bold text-lg">{tank.inflowRate.toFixed(0)}</p>
              <p className="text-slate-500 text-[10px]">L/hour</p>
            </div>
            <div className="bg-slate-800/60 rounded-lg p-3 border border-slate-700/30">
              <div className="flex items-center gap-2 text-blue-400 text-xs mb-1">
                <TrendingDown className="w-3 h-3" /> Outflow Rate
              </div>
              <p className="text-white font-bold text-lg">{tank.outflowRate.toFixed(0)}</p>
              <p className="text-slate-500 text-[10px]">L/hour</p>
            </div>
          </div>

          {/* Gauge */}
          <div className="flex items-center gap-2 bg-slate-800/40 rounded-lg p-3 border border-slate-700/30">
            <Gauge className="w-4 h-4 text-cyan-400" />
            <div className="flex-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Net Flow</span>
                <span className={`font-bold ${tank.inflowRate > tank.outflowRate ? 'text-emerald-400' : 'text-red-400'}`}>
                  {tank.inflowRate > tank.outflowRate ? '+' : ''}{(tank.inflowRate - tank.outflowRate).toFixed(0)} L/h
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pre-emptive Status */}
      <div className={`rounded-xl p-3 border ${
        tank.preEmptied 
          ? 'bg-emerald-500/10 border-emerald-500/30' 
          : 'bg-slate-800/40 border-slate-700/30'
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${tank.preEmptied ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`} />
            <span className="text-sm text-slate-300">
              {tank.preEmptied ? 'Pre-emptive drain executed — optimal capacity for storm' : 'Monitoring — auto-drain on storm detection'}
            </span>
          </div>
          <span className={`text-xs font-bold ${tank.preEmptied ? 'text-emerald-400' : 'text-slate-500'}`}>
            {tank.preEmptied ? 'ACTIVE' : 'STANDBY'}
          </span>
        </div>
      </div>
    </div>
  );
}
