import { Cloud, Wind, Droplets, Thermometer, AlertTriangle, Brain, Zap } from 'lucide-react';
import type { WeatherData } from '../data/types';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface Props {
  weather: WeatherData;
  tank: { currentLevel: number; maxCapacity: number; preEmptied: boolean };
}

export function WeatherPanel({ weather, tank }: Props) {
  const hasHeavyRain = weather.forecast.some(f => f.rain > 40);
  const capacityPercent = (tank.currentLevel / tank.maxCapacity) * 100;

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 border border-slate-700/50 shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Brain className="w-5 h-5 text-cyan-400" />
            AI Weather Prediction
          </h2>
          <p className="text-slate-400 text-sm mt-1">OpenWeather API Integration</p>
        </div>
        <div className={`px-3 py-1.5 rounded-full text-xs font-bold ${
          hasHeavyRain ? 'bg-red-500/20 text-red-400 animate-pulse' : 'bg-emerald-500/20 text-emerald-400'
        }`}>
          {hasHeavyRain ? '⚠ STORM ALERT' : '✓ CLEAR'}
        </div>
      </div>

      {/* Current Weather */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-700/30">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
            <Cloud className="w-3 h-3" /> Condition
          </div>
          <p className="text-white font-semibold text-sm">{weather.condition}</p>
        </div>
        <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-700/30">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
            <Thermometer className="w-3 h-3" /> Temperature
          </div>
          <p className="text-white font-semibold text-sm">{weather.temp.toFixed(1)}°C</p>
        </div>
        <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-700/30">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
            <Droplets className="w-3 h-3" /> Humidity
          </div>
          <p className="text-white font-semibold text-sm">{weather.humidity.toFixed(0)}%</p>
        </div>
        <div className="bg-slate-800/60 rounded-xl p-3 border border-slate-700/30">
          <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
            <Wind className="w-3 h-3" /> Wind
          </div>
          <p className="text-white font-semibold text-sm">{weather.windSpeed.toFixed(0)} km/h</p>
        </div>
      </div>

      {/* Rainfall Chart */}
      <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/30 mb-4">
        <h3 className="text-sm font-semibold text-slate-300 mb-3">8-Hour Rainfall Prediction (mm)</h3>
        <ResponsiveContainer width="100%" height={160}>
          <AreaChart data={weather.forecast}>
            <defs>
              <linearGradient id="rainGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="hour" tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px', color: '#fff' }}
              labelStyle={{ color: '#94a3b8' }}
            />
            <Area type="monotone" dataKey="rain" stroke="#06b6d4" fill="url(#rainGradient)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* AI Pre-emptive Action */}
      <div className={`rounded-xl p-4 border ${
        tank.preEmptied 
          ? 'bg-emerald-500/10 border-emerald-500/30' 
          : hasHeavyRain && capacityPercent > 60
            ? 'bg-amber-500/10 border-amber-500/30 animate-pulse'
            : 'bg-slate-800/40 border-slate-700/30'
      }`}>
        <div className="flex items-start gap-3">
          <div className={`p-2 rounded-lg ${
            tank.preEmptied ? 'bg-emerald-500/20' : 'bg-amber-500/20'
          }`}>
            {tank.preEmptied ? (
              <Zap className="w-5 h-5 text-emerald-400" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-amber-400" />
            )}
          </div>
          <div>
            <h4 className="text-sm font-bold text-white mb-1">
              {tank.preEmptied ? 'AI Pre-emptive Drain Complete' : 'AI Pre-emptive Action Ready'}
            </h4>
            <p className="text-xs text-slate-400">
              {tank.preEmptied 
                ? `Successfully drained ${(tank.currentLevel * 0.4).toFixed(0)}L to underground borewell. Tank at optimal ${capacityPercent.toFixed(0)}% capacity for storm capture.`
                : hasHeavyRain && capacityPercent > 60
                  ? `Heavy cyclone predicted in 2 hours. AI recommends draining ${((capacityPercent - 40) * tank.maxCapacity / 100).toFixed(0)}L to maximize capture.`
                  : 'No immediate action needed. Monitoring weather patterns continuously.'
              }
            </p>
            {!tank.preEmptied && hasHeavyRain && capacityPercent > 60 && (
              <button className="mt-3 px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-white text-xs font-bold rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-cyan-500/25">
                🤖 Execute AI Pre-emptive Drain
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
