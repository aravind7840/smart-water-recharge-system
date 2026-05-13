import { useState } from 'react';
import { Shield, RefreshCw, Activity, Beaker, Waves } from 'lucide-react';
import type { WaterQuality } from '../data/types';

interface Props {
  quality: WaterQuality;
  onBackwash: () => void;
}

export function QualityPanel({ quality, onBackwash }: Props) {
  const [isBackwashing, setIsBackwashing] = useState(false);

  const handleBackwash = () => {
    setIsBackwashing(true);
    onBackwash();
    setTimeout(() => setIsBackwashing(false), 3000);
  };

  const statusColor = {
    excellent: 'text-emerald-400 bg-emerald-500/20 border-emerald-500/30',
    good: 'text-blue-400 bg-blue-500/20 border-blue-500/30',
    fair: 'text-amber-400 bg-amber-500/20 border-amber-500/30',
    poor: 'text-red-400 bg-red-500/20 border-red-500/30',
  }[quality.status];

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 border border-slate-700/50 shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-emerald-400" />
            Water Quality Monitor
          </h2>
          <p className="text-slate-400 text-sm mt-1">Self-cleaning filtration system</p>
        </div>
        <div className={`px-3 py-1.5 rounded-full text-xs font-bold border ${statusColor}`}>
          {quality.status.toUpperCase()}
        </div>
      </div>

      {/* Quality Metrics */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {/* TDS */}
        <div className="bg-slate-800/60 rounded-xl p-4 border border-slate-700/30 text-center">
          <Beaker className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
          <p className="text-slate-400 text-xs mb-1">TDS (ppm)</p>
          <p className={`text-2xl font-bold ${
            quality.tds < 50 ? 'text-emerald-400' : quality.tds < 100 ? 'text-amber-400' : 'text-red-400'
          }`}>
            {quality.tds.toFixed(1)}
          </p>
          <div className="mt-2 h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                quality.tds < 50 ? 'bg-emerald-500' : quality.tds < 100 ? 'bg-amber-500' : 'bg-red-500'
              }`}
              style={{ width: `${Math.min(100, (quality.tds / 200) * 100)}%` }}
            />
          </div>
          <p className="text-slate-500 text-[10px] mt-1">Safe: &lt;100 ppm</p>
        </div>

        {/* pH */}
        <div className="bg-slate-800/60 rounded-xl p-4 border border-slate-700/30 text-center">
          <Activity className="w-6 h-6 text-purple-400 mx-auto mb-2" />
          <p className="text-slate-400 text-xs mb-1">pH Level</p>
          <p className={`text-2xl font-bold ${
            quality.ph >= 6.5 && quality.ph <= 7.5 ? 'text-emerald-400' : quality.ph >= 6 && quality.ph <= 8 ? 'text-amber-400' : 'text-red-400'
          }`}>
            {quality.ph.toFixed(2)}
          </p>
          <div className="mt-2 h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                quality.ph >= 6.5 && quality.ph <= 7.5 ? 'bg-emerald-500' : quality.ph >= 6 && quality.ph <= 8 ? 'bg-amber-500' : 'bg-red-500'
              }`}
              style={{ width: `${((quality.ph - 5) / 5) * 100}%` }}
            />
          </div>
          <p className="text-slate-500 text-[10px] mt-1">Safe: 6.5 - 7.5</p>
        </div>

        {/* Turbidity */}
        <div className="bg-slate-800/60 rounded-xl p-4 border border-slate-700/30 text-center">
          <Waves className="w-6 h-6 text-blue-400 mx-auto mb-2" />
          <p className="text-slate-400 text-xs mb-1">Turbidity (NTU)</p>
          <p className={`text-2xl font-bold ${
            quality.turbidity < 3 ? 'text-emerald-400' : quality.turbidity < 6 ? 'text-amber-400' : 'text-red-400'
          }`}>
            {quality.turbidity.toFixed(1)}
          </p>
          <div className="mt-2 h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                quality.turbidity < 3 ? 'bg-emerald-500' : quality.turbidity < 6 ? 'bg-amber-500' : 'bg-red-500'
              }`}
              style={{ width: `${Math.min(100, (quality.turbidity / 10) * 100)}%` }}
            />
          </div>
          <p className="text-slate-500 text-[10px] mt-1">Safe: &lt;5 NTU</p>
        </div>
      </div>

      {/* Backwash Control */}
      <div className={`rounded-xl p-4 border transition-all duration-500 ${
        isBackwashing 
          ? 'bg-cyan-500/10 border-cyan-500/40 shadow-lg shadow-cyan-500/20' 
          : 'bg-slate-800/40 border-slate-700/30'
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${isBackwashing ? 'bg-cyan-500/30' : 'bg-slate-700'}`}>
              <RefreshCw className={`w-5 h-5 ${isBackwashing ? 'text-cyan-400 animate-spin' : 'text-slate-400'}`} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">
                {isBackwashing ? 'Backwash Cycle In Progress...' : 'Motorized Backwash Filter'}
              </h4>
              <p className="text-xs text-slate-400">
                {isBackwashing 
                  ? 'Cleaning filter media — reversing flow to remove trapped particles' 
                  : 'Auto-triggers when flow rate drops below threshold. Cleans filter media automatically.'}
              </p>
            </div>
          </div>
          <button
            onClick={handleBackwash}
            disabled={isBackwashing}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              isBackwashing
                ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                : 'bg-cyan-500 hover:bg-cyan-400 text-white shadow-lg shadow-cyan-500/25 transform hover:scale-105'
            }`}
          >
            {isBackwashing ? 'Washing...' : 'Force Backwash'}
          </button>
        </div>

        {/* Flow Rate Monitor */}
        {isBackwashing && (
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-xs text-slate-400">
              <span>Backwash Progress</span>
              <span className="text-cyan-400 font-mono">67%</span>
            </div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full animate-pulse" style={{ width: '67%' }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
