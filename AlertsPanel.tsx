import { Bell, CheckCircle2, AlertTriangle, XCircle, Info } from 'lucide-react';
import type { SystemAlert } from '../data/types';

interface Props {
  alerts: SystemAlert[];
}

export function AlertsPanel({ alerts }: Props) {
  const iconMap = {
    success: <CheckCircle2 className="w-4 h-4 text-emerald-400" />,
    info: <Info className="w-4 h-4 text-blue-400" />,
    warning: <AlertTriangle className="w-4 h-4 text-amber-400" />,
    critical: <XCircle className="w-4 h-4 text-red-400" />,
  };

  const bgMap = {
    success: 'bg-emerald-500/10 border-emerald-500/20',
    info: 'bg-blue-500/10 border-blue-500/20',
    warning: 'bg-amber-500/10 border-amber-500/20',
    critical: 'bg-red-500/10 border-red-500/20',
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 border border-slate-700/50 shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Bell className="w-5 h-5 text-amber-400" />
            System Alerts
          </h2>
          <p className="text-slate-400 text-sm mt-1">Real-time notifications & events</p>
        </div>
        <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full animate-pulse">
          {alerts.length} NEW
        </span>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`rounded-xl p-4 border transition-all hover:scale-[1.01] ${bgMap[alert.type]}`}
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 shrink-0">
                {iconMap[alert.type]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white font-medium leading-snug">
                  {alert.message}
                </p>
                <p className="text-xs text-slate-500 mt-1.5">{alert.timestamp}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
