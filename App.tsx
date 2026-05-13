import { useState, useCallback } from 'react';
import { Droplets, Brain, Shield, Link2, BarChart3, Settings, Wifi, LogOut, User, ChevronDown, Activity, Beaker, Waves, Zap, ArrowRightLeft } from 'lucide-react';
import { useSimulation } from './hooks/useSimulation';
import { WeatherPanel } from './components/WeatherPanel';
import { TankPanel } from './components/TankPanel';
import { QualityPanel } from './components/QualityPanel';
import { BlockchainPanel } from './components/BlockchainPanel';
import { AlertsPanel } from './components/AlertsPanel';
import { Login } from './components/Login';

interface User {
  name: string;
  email: string;
}

type Tab = 'dashboard' | 'weather' | 'tank' | 'quality' | 'blockchain';

export function App() {
  const [user, setUser] = useState<User | null>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const { weather, tank, quality, blockchain, alerts, totalRecharged, creditsEarned, triggerBackwash } = useSimulation();

  const handleLogin = useCallback((loggedInUser: User) => {
    setUser(loggedInUser);
  }, []);

  const handleLogout = useCallback(() => {
    setUser(null);
    setShowUserMenu(false);
  }, []);

  // Show login if not authenticated
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const tabs = [
    { id: 'dashboard' as const, label: 'Dashboard', icon: BarChart3 },
    { id: 'weather' as const, label: 'AI Weather', icon: Brain },
    { id: 'tank' as const, label: 'Storage Tank', icon: Droplets },
    { id: 'quality' as const, label: 'Water Quality', icon: Shield },
    { id: 'blockchain' as const, label: 'Blockchain', icon: Link2 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-slate-800/50 bg-slate-900/80 backdrop-blur-xl sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/25">
                  <Droplets className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-slate-900 animate-pulse" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent cursor-pointer" onClick={() => setActiveTab('dashboard')}>
                  AquaVault
                </h1>
                <p className="text-[10px] text-slate-500 -mt-0.5 tracking-wider uppercase">Smart Rainwater Harvesting</p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <div className="flex items-center gap-2 bg-slate-800/60 rounded-full px-4 py-2 border border-slate-700/30">
                <Wifi className="w-4 h-4 text-emerald-400" />
                <span className="text-xs text-slate-300">Connected</span>
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              </div>
              <div className="flex items-center gap-2 bg-slate-800/60 rounded-full px-4 py-2 border border-slate-700/30">
                <Settings className="w-4 h-4 text-slate-400" />
                <span className="text-xs text-slate-300">System Active</span>
              </div>
            </div>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-3 bg-slate-800/60 hover:bg-slate-700/60 rounded-full pl-3 pr-4 py-2 border border-slate-700/30 hover:border-slate-600/50 transition-all group"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-violet-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-cyan-500/20">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-semibold text-white leading-tight">{user.name}</p>
                  <p className="text-[10px] text-slate-400 leading-tight">{user.email}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-300 transition-colors" />
              </button>

              {/* Dropdown Menu */}
              {showUserMenu && (
                <div className="absolute right-0 mt-3 w-64 bg-slate-800/95 backdrop-blur-xl rounded-2xl border border-slate-700/40 shadow-2xl shadow-slate-900/80 overflow-hidden z-50 animate-fadeIn">
                  <div className="p-4 border-b border-slate-700/30">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-violet-500 rounded-full flex items-center justify-center text-white text-lg font-bold shadow-lg shadow-cyan-500/20">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">{user.name}</p>
                        <p className="text-xs text-slate-400">{user.email}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-2">
                    <div className="bg-slate-700/20 rounded-xl p-3 mb-2">
                      <div className="grid grid-cols-2 gap-3 text-center">
                        <div>
                          <p className="text-lg font-bold text-cyan-400">{creditsEarned.toFixed(1)}</p>
                          <p className="text-[10px] text-slate-400">Credits</p>
                        </div>
                        <div>
                          <p className="text-lg font-bold text-emerald-400">{totalRecharged.toLocaleString()}L</p>
                          <p className="text-[10px] text-slate-400">Recharged</p>
                        </div>
                      </div>
                    </div>

                    <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-slate-300 hover:bg-slate-700/40 rounded-xl transition-colors">
                      <User className="w-4 h-4 text-slate-400" />
                      Profile Settings
                    </button>
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-slate-300 hover:bg-slate-700/40 rounded-xl transition-colors">
                      <Settings className="w-4 h-4 text-slate-400" />
                      System Preferences
                    </button>
                  </div>

                  <div className="p-2 border-t border-slate-700/30">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-400 hover:bg-red-500/10 rounded-xl transition-colors font-medium"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="relative z-10 border-b border-slate-800/50 bg-slate-900/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto py-2 scrollbar-hide">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setShowUserMenu(false);
                }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/30 shadow-lg shadow-cyan-500/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
        {/* Quick Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-800/40 backdrop-blur-sm rounded-xl p-4 border border-slate-700/30 hover:border-cyan-500/30 transition-all cursor-pointer" onClick={() => setActiveTab('tank')}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-400">Tank Level</span>
              <Droplets className="w-4 h-4 text-cyan-400" />
            </div>
            <p className="text-2xl font-bold text-white">{tank.currentLevel.toFixed(0)}L</p>
            <div className="mt-2 h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-1000 ${
                  tank.currentLevel / tank.maxCapacity > 0.8 ? 'bg-red-500' : tank.currentLevel / tank.maxCapacity > 0.6 ? 'bg-amber-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${(tank.currentLevel / tank.maxCapacity) * 100}%` }}
              />
            </div>
          </div>

          <div className="bg-slate-800/40 backdrop-blur-sm rounded-xl p-4 border border-slate-700/30 hover:border-emerald-500/30 transition-all cursor-pointer" onClick={() => setActiveTab('blockchain')}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-400">Total Recharged</span>
              <Droplets className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-2xl font-bold text-white">{totalRecharged.toLocaleString()}L</p>
            <p className="text-xs text-emerald-400 mt-1">↑ 12% this month</p>
          </div>

          <div className="bg-slate-800/40 backdrop-blur-sm rounded-xl p-4 border border-slate-700/30 hover:border-violet-500/30 transition-all cursor-pointer" onClick={() => setActiveTab('blockchain')}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-400">Water Credits</span>
              <div className="w-4 h-4 bg-violet-500/20 rounded-full flex items-center justify-center">
                <span className="text-violet-400 text-[8px] font-bold">✦</span>
              </div>
            </div>
            <p className="text-2xl font-bold text-white">{creditsEarned.toFixed(1)}</p>
            <p className="text-xs text-violet-400 mt-1">≈ ₹{Math.round(creditsEarned * 15)} tax rebate</p>
          </div>

          <div className="bg-slate-800/40 backdrop-blur-sm rounded-xl p-4 border border-slate-700/30 hover:border-amber-500/30 transition-all cursor-pointer" onClick={() => setActiveTab('quality')}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-400">Water Quality</span>
              <Shield className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-2xl font-bold text-white capitalize">{quality.status}</p>
            <p className="text-xs text-slate-400 mt-1">TDS: {quality.tds.toFixed(0)}ppm</p>
          </div>
        </div>

        {/* Tab Pages */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <WeatherPanel weather={weather} tank={tank} />
              <TankPanel tank={tank} />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <QualityPanel quality={quality} onBackwash={triggerBackwash} />
              <BlockchainPanel blocks={blockchain} totalRecharged={totalRecharged} creditsEarned={creditsEarned} />
            </div>
            <AlertsPanel alerts={alerts} />
          </div>
        )}

        {activeTab === 'weather' && (
          <div className="space-y-8 animate-fadeIn">
            <WeatherPanel weather={weather} tank={tank} />
            
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 border border-slate-700/50 shadow-2xl">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Brain className="w-5 h-5 text-cyan-400" />
                AI Prediction Engine Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-800/60 rounded-xl p-5 border border-slate-700/30">
                  <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4">
                    <Brain className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">LSTM Neural Network Model</h3>
                  <p className="text-sm text-slate-400">
                    Runs on advanced sequence forecasting to analyze historical pressure, temperature, and satellite telemetry data. Over 94% accurate in identifying intense storm surges 2-4 hours before precipitation peak.
                  </p>
                </div>

                <div className="bg-slate-800/60 rounded-xl p-5 border border-slate-700/30">
                  <div className="w-10 h-10 bg-violet-500/20 rounded-lg flex items-center justify-center mb-4">
                    <Wifi className="w-5 h-5 text-violet-400" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">Multi-Source API Sync</h3>
                  <p className="text-sm text-slate-400">
                    Aggregates atmospheric data from OpenWeatherMap, local weather radars, barometric sensors, and NOAA satellite streams to construct localized high-resolution rainfall forecasts.
                  </p>
                </div>

                <div className="bg-slate-800/60 rounded-xl p-5 border border-slate-700/30">
                  <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-4">
                    <Zap className="w-5 h-5 text-emerald-400" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">Automated Execution</h3>
                  <p className="text-sm text-slate-400">
                    Triggers pre-emptive storage draining into underground channels exactly 2 hours prior to rainfall. Reclaims headroom and prevents system overflows during torrential storm events.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tank' && (
          <div className="space-y-8 animate-fadeIn">
            <TankPanel tank={tank} />
            
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 border border-slate-700/50 shadow-2xl">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Droplets className="w-5 h-5 text-blue-400" />
                Tank Capacity Optimization
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-800/60 rounded-xl p-6 border border-slate-700/30">
                  <h3 className="text-base font-bold text-blue-400 mb-4">Storage Statistics</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm border-b border-slate-700/30 pb-2">
                      <span className="text-slate-400">Max Capacity</span>
                      <span className="text-white font-mono font-bold text-base">{tank.maxCapacity.toLocaleString()} L</span>
                    </div>
                    <div className="flex justify-between items-center text-sm border-b border-slate-700/30 pb-2">
                      <span className="text-slate-400">Current Volume</span>
                      <span className="text-white font-mono font-bold text-base">{tank.currentLevel.toFixed(0)} L</span>
                    </div>
                    <div className="flex justify-between items-center text-sm border-b border-slate-700/30 pb-2">
                      <span className="text-slate-400">Available Space</span>
                      <span className="text-emerald-400 font-mono font-bold text-base">{(tank.maxCapacity - tank.currentLevel).toFixed(0)} L</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-400">Utilization Rate</span>
                      <span className="text-white font-mono font-bold text-base">{((tank.currentLevel / tank.maxCapacity) * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-800/60 rounded-xl p-6 border border-slate-700/30">
                  <h3 className="text-base font-bold text-emerald-400 mb-4">AI Optimization Insights</h3>
                  <div className="space-y-3">
                    {tank.currentLevel > tank.maxCapacity * 0.7 ? (
                      <p className="text-sm text-amber-400 bg-amber-500/10 rounded-xl p-3 border border-amber-500/20">
                        ⚠️ High storage levels detected. If heavy precipitation is expected, AI will auto-trigger a pre-emptive purge to make room for cleaner rain water.
                      </p>
                    ) : (
                      <p className="text-sm text-emerald-400 bg-emerald-500/10 rounded-xl p-3 border border-emerald-500/20">
                        ✅ Storage is in optimal target range (40%-70%). Plenty of headroom to accommodate expected incoming runoff while preserving adequate water reserves.
                      </p>
                    )}
                    <div className="bg-slate-700/30 rounded-xl p-3 text-xs text-slate-400 flex flex-col gap-1.5">
                      <p>💧 Rooftop Catchment Area: <strong className="text-white">250 sq. meters</strong></p>
                      <p>🌧️ Estimated Runoff Efficiency: <strong className="text-white">90%</strong></p>
                      <p>📈 Peak Inflow recorded: <strong className="text-white">820 L/hour</strong></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'quality' && (
          <div className="space-y-8 animate-fadeIn">
            <QualityPanel quality={quality} onBackwash={triggerBackwash} />
            
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 border border-slate-700/50 shadow-2xl">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-emerald-400" />
                Filtration System Architecture
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-800/60 rounded-xl p-5 border border-slate-700/30">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-1 rounded-full text-[10px] bg-cyan-500/20 text-cyan-400 font-bold">STAGE 1</span>
                    <Waves className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">Motorized Sediment Filter</h3>
                  <p className="text-sm text-slate-400">
                    Filters out dirt, rust, silt, sand, and other particulates down to 5 microns. High turbidity triggers automatic backwash cycle.
                  </p>
                </div>

                <div className="bg-slate-800/60 rounded-xl p-5 border border-slate-700/30">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-1 rounded-full text-[10px] bg-purple-500/20 text-purple-400 font-bold">STAGE 2</span>
                    <Beaker className="w-5 h-5 text-purple-400" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">Activated Carbon Filtration</h3>
                  <p className="text-sm text-slate-400">
                    Eliminates organic compounds, heavy metals, pesticides, and municipal chlorine, significantly improving taste, odor, and color clarity.
                  </p>
                </div>

                <div className="bg-slate-800/60 rounded-xl p-5 border border-slate-700/30">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-1 rounded-full text-[10px] bg-emerald-500/20 text-emerald-400 font-bold">STAGE 3</span>
                    <Activity className="w-5 h-5 text-emerald-400" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">UV-C Sanitization</h3>
                  <p className="text-sm text-slate-400">
                    99.99% effective against microbes, bacteria, and pathogens. Ensures only completely pathogen-safe water enters the aquifer recharge.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'blockchain' && (
          <div className="space-y-8 animate-fadeIn">
            <BlockchainPanel blocks={blockchain} totalRecharged={totalRecharged} creditsEarned={creditsEarned} />
            
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 border border-slate-700/50 shadow-2xl">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Link2 className="w-5 h-5 text-violet-400" />
                Ledger Architecture & Smart Contracts
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-800/60 rounded-xl p-6 border border-slate-700/30">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-violet-500/20 rounded-lg flex items-center justify-center">
                      <Shield className="w-5 h-5 text-violet-400" />
                    </div>
                    <h3 className="text-base font-bold text-white">Consensus & Security</h3>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Uses a private, energy-efficient consensus mechanism specifically designed for municipal and community ledgers. Each node (residence) keeps an updated copy of the ledger, eliminating single points of failure. Cryptographic signatures ensure all trade records are tamper-proof and mathematically auditable.
                  </p>
                </div>

                <div className="bg-slate-800/60 rounded-xl p-6 border border-slate-700/30">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                      <ArrowRightLeft className="w-5 h-5 text-emerald-400" />
                    </div>
                    <h3 className="text-base font-bold text-white">Smart Contract Trading</h3>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed font-normal">
                    Smart contracts automatically govern trade ratios based on local water scarcity indexing. Residents with excess recharge credits can directly sell them to neighbors who have not met localized harvesting targets, or redeem them through the integrated municipal API to receive direct rebates on property tax statements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/50 bg-slate-900/40 backdrop-blur-sm mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Droplets className="w-5 h-5 text-cyan-400" />
              <span className="text-sm font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                AquaVault
              </span>
              <span className="text-xs text-slate-500">v2.0 — Smart Rainwater Harvesting System</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span>AI-Powered Predictions</span>
              <span>•</span>
              <span>Blockchain Credits</span>
              <span>•</span>
              <span>Self-Cleaning Filtration</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Click outside to close user menu */}
      {showUserMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowUserMenu(false)}
        />
      )}
    </div>
  );
}
