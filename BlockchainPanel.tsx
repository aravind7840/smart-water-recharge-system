import { Link2, ArrowRightLeft, Gift, Building2, Shield, Hash } from 'lucide-react';
import type { BlockchainBlock } from '../data/types';

interface Props {
  blocks: BlockchainBlock[];
  totalRecharged: number;
  creditsEarned: number;
}

export function BlockchainPanel({ blocks, totalRecharged, creditsEarned }: Props) {
  const reversed = [...blocks].reverse();

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 border border-slate-700/50 shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Link2 className="w-5 h-5 text-violet-400" />
            Blockchain Water Credits
          </h2>
          <p className="text-slate-400 text-sm mt-1">Private digital ledger for water recharge tracking</p>
        </div>
        <div className="flex items-center gap-2 bg-violet-500/10 border border-violet-500/30 rounded-full px-3 py-1.5">
          <Shield className="w-4 h-4 text-violet-400" />
          <span className="text-violet-400 text-xs font-bold">LEDGER ACTIVE</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 rounded-xl p-4 border border-emerald-500/20">
          <div className="flex items-center gap-2 text-emerald-400 text-xs mb-2">
            <Hash className="w-3 h-3" /> Total Recharged
          </div>
          <p className="text-white text-2xl font-bold">{totalRecharged.toLocaleString()}</p>
          <p className="text-slate-500 text-xs mt-1">liters into borewell</p>
        </div>
        <div className="bg-gradient-to-br from-violet-500/10 to-violet-500/5 rounded-xl p-4 border border-violet-500/20">
          <div className="flex items-center gap-2 text-violet-400 text-xs mb-2">
            <Gift className="w-3 h-3" /> Water Credits Earned
          </div>
          <p className="text-white text-2xl font-bold">{creditsEarned.toFixed(1)}</p>
          <p className="text-slate-500 text-xs mt-1">tradeable credits</p>
        </div>
      </div>

      {/* Blockchain Ledger */}
      <div className="space-y-3 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
        {reversed.map((block, idx) => (
          <div key={block.id} className="relative">
            {/* Connector Line */}
            {idx < reversed.length - 1 && (
              <div className="absolute left-4 top-12 w-0.5 h-full bg-gradient-to-b from-violet-500/40 to-transparent" />
            )}
            
            <div className={`bg-slate-800/60 rounded-xl p-4 border transition-all hover:border-violet-500/40 ${
              block.type === 'trade' ? 'border-amber-500/30' : 'border-slate-700/30'
            }`}>
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 rounded-lg ${
                    block.type === 'recharge' ? 'bg-emerald-500/20' : block.type === 'trade' ? 'bg-amber-500/20' : 'bg-blue-500/20'
                  }`}>
                    {block.type === 'recharge' ? (
                      <Hash className="w-3 h-3 text-emerald-400" />
                    ) : block.type === 'trade' ? (
                      <ArrowRightLeft className="w-3 h-3 text-amber-400" />
                    ) : (
                      <Building2 className="w-3 h-3 text-blue-400" />
                    )}
                  </div>
                  <span className="text-xs font-bold text-white uppercase">{block.type}</span>
                </div>
                <span className="text-[10px] font-mono text-slate-500 bg-slate-700/50 px-2 py-1 rounded">
                  #{block.id.split('-')[1]}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                <div>
                  <span className="text-slate-500">From:</span>
                  <span className="text-slate-300 ml-1">{block.sender}</span>
                </div>
                <div>
                  <span className="text-slate-500">To:</span>
                  <span className="text-slate-300 ml-1">{block.receiver}</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-emerald-400 font-bold">{block.liters}L</span>
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 font-mono text-[10px]">Hash: {block.hash}</span>
                </div>
              </div>

              <div className="mt-2 flex items-center gap-1 text-[10px] text-slate-600">
                <span>Prev: {block.prevHash}</span>
                <span className="mx-1">→</span>
                <span className="text-violet-400">{block.hash}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Credit Trading Info */}
      <div className="mt-4 bg-gradient-to-r from-violet-500/10 to-blue-500/10 rounded-xl p-4 border border-violet-500/20">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-violet-500/20 rounded-lg">
            <ArrowRightLeft className="w-5 h-5 text-violet-400" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Neighbor Credit Trading</h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Trade water credits with neighbors or redeem for property tax rebates from the city. 
              Current rate: 1 credit = ₹15 tax rebate.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
