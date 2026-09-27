import React from 'react';
import { Athlete } from '../../types';
import { Users, CheckCircle2, AlertTriangle, AlertCircle, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface TeamSummaryProps {
  athletes: Athlete[];
  onSelectStatusFilter?: (status: string) => void;
  activeStatusFilter?: string;
}

export const TeamSummary: React.FC<TeamSummaryProps> = ({
  athletes,
  onSelectStatusFilter,
  activeStatusFilter = 'all',
}) => {
  const totalAthletes = athletes.length;
  const stableCount = athletes.filter(a => a.status === 'stable').length;
  const monitorCount = athletes.filter(a => a.status === 'monitor').length;
  const attentionCount = athletes.filter(a => a.status === 'attention').length;

  // Average team readiness
  const avgReadiness = Math.round(
    athletes.reduce((acc, a) => acc + a.readiness, 0) / (totalAthletes || 1)
  );
  // Average team load
  const avgLoad = Math.round(
    athletes.reduce((acc, a) => acc + a.trainingLoad, 0) / (totalAthletes || 1)
  );

  return (
    <div className="bg-[#0D1422] border border-[#182337] rounded-xl p-5 md:p-6 shadow-sm">
      {/* Top micro-bar: Squad instrumentation summary */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-5 mb-5 border-b border-[#182337] gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#8D99AB] uppercase tracking-wider">
            <Users className="w-3.5 h-3.5 text-[#42D9FF]" />
            <span>Squad Capacity Instrumentation</span>
            <span className="text-[#5D697B]">·</span>
            <span className="text-[#27D69A] font-medium">Live Roster Active</span>
          </div>
          <div className="flex items-baseline gap-3 mt-1">
            <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F4F7FB] tabular-nums font-mono">
              {totalAthletes}
            </span>
            <span className="text-sm text-[#8D99AB]">Athletes Tracked</span>
            <span className="hidden sm:inline text-xs text-[#5D697B] font-mono">
              (Avg Readiness: <span className="text-[#F4F7FB] font-semibold">{avgReadiness}</span> · Avg Load:{' '}
              <span className="text-[#F4F7FB] font-semibold">{avgLoad} AU</span>)
            </span>
          </div>
        </div>

        {/* Status Distribution Pills / Filter Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-[#070B14] border border-[#182337] rounded-lg self-start lg:self-auto">
          <button
            onClick={() => onSelectStatusFilter?.('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              activeStatusFilter === 'all'
                ? 'bg-[#182337] text-[#F4F7FB] shadow-xs'
                : 'text-[#8D99AB] hover:text-[#F4F7FB]'
            }`}
          >
            All ({totalAthletes})
          </button>
          <button
            onClick={() => onSelectStatusFilter?.('stable')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 ${
              activeStatusFilter === 'stable'
                ? 'bg-[#27D69A]/15 text-[#27D69A] border border-[#27D69A]/30'
                : 'text-[#8D99AB] hover:text-[#27D69A]'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#27D69A]" />
            <span>Stable ({stableCount})</span>
          </button>
          <button
            onClick={() => onSelectStatusFilter?.('monitor')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 ${
              activeStatusFilter === 'monitor'
                ? 'bg-[#F4B740]/15 text-[#F4B740] border border-[#F4B740]/30'
                : 'text-[#8D99AB] hover:text-[#F4B740]'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F4B740]" />
            <span>Monitor ({monitorCount})</span>
          </button>
          <button
            onClick={() => onSelectStatusFilter?.('attention')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 ${
              activeStatusFilter === 'attention'
                ? 'bg-[#FF5C67]/15 text-[#FF5C67] border border-[#FF5C67]/30'
                : 'text-[#8D99AB] hover:text-[#FF5C67]'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5C67]" />
            <span>Attention ({attentionCount})</span>
          </button>
        </div>
      </div>

      {/* Visually balanced 4-part squad overview: Total Squad (Hero), Stable, Monitor, Attention */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. TOTAL SQUAD (Distinctive Hero Card) */}
        <div
          onClick={() => onSelectStatusFilter?.('all')}
          className={`p-5 rounded-xl bg-[#121B2B] border transition-all cursor-pointer flex flex-col justify-between group relative overflow-hidden ${
            activeStatusFilter === 'all'
              ? 'border-[#7167FF] shadow-lg shadow-[#7167FF]/10'
              : 'border-[#182337] hover:border-[#7167FF]/40'
          }`}
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#7167FF] to-[#42D9FF]" />
          <div>
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#42D9FF] font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                Total Squad
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#070B14] text-[#8D99AB] border border-[#182337]">
                Live Roster
              </span>
            </div>

            <div className="flex items-baseline gap-2 mt-3">
              <span className="text-4xl sm:text-5xl font-extrabold text-[#F4F7FB] tabular-nums font-mono">
                {totalAthletes}
              </span>
              <span className="text-xs text-[#8D99AB] font-medium">Athletes</span>
            </div>

            {/* Capacity breakdown bar */}
            <div className="mt-3.5 space-y-1">
              <div className="h-1.5 w-full bg-[#070B14] rounded-full overflow-hidden flex">
                <div style={{ width: `${(stableCount / totalAthletes) * 100}%` }} className="bg-[#27D69A] h-full" title={`Stable: ${stableCount}`} />
                <div style={{ width: `${(monitorCount / totalAthletes) * 100}%` }} className="bg-[#F4B740] h-full" title={`Monitor: ${monitorCount}`} />
                <div style={{ width: `${(attentionCount / totalAthletes) * 100}%` }} className="bg-[#FF5C67] h-full" title={`Attention: ${attentionCount}`} />
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-[#5D697B]">
                <span>{Math.round((stableCount / totalAthletes) * 100)}% nominal</span>
                <span>Avg {avgReadiness} readiness</span>
              </div>
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-[#182337] flex items-center justify-between text-xs text-[#8D99AB]">
            <span className="truncate">View all athletes</span>
            <span className="text-[#42D9FF] font-mono text-xs group-hover:translate-x-0.5 transition-transform">
              All →
            </span>
          </div>
        </div>

        {/* 2. STABLE (Optimal Status Card) */}
        <div
          onClick={() => onSelectStatusFilter?.('stable')}
          className={`p-5 rounded-xl bg-[#121B2B] border transition-all cursor-pointer flex flex-col justify-between group relative overflow-hidden ${
            activeStatusFilter === 'stable'
              ? 'border-[#27D69A] shadow-lg shadow-[#27D69A]/10'
              : 'border-[#182337] hover:border-[#27D69A]/50'
          }`}
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#27D69A]" />
          <div>
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#27D69A] font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Stable
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#27D69A]/10 text-[#27D69A] border border-[#27D69A]/20">
                Optimal
              </span>
            </div>

            <div className="flex items-baseline gap-2 mt-3">
              <span className="text-4xl sm:text-5xl font-extrabold text-[#F4F7FB] tabular-nums font-mono">
                {stableCount}
              </span>
              <span className="text-xs text-[#8D99AB]">Athletes</span>
            </div>

            <p className="text-xs text-[#8D99AB] mt-2 leading-relaxed">
              Nominal physical adaptation. Workload and sleep balance aligned.
            </p>
          </div>

          <div className="pt-3 mt-3 border-t border-[#182337] flex items-center justify-between text-xs text-[#8D99AB]">
            <span className="text-[11px] font-mono text-[#27D69A]">66.7% Squad</span>
            <span className="text-[#27D69A] font-mono text-xs group-hover:translate-x-0.5 transition-transform">
              Filter →
            </span>
          </div>
        </div>

        {/* 3. MONITOR (Watchlist Card) */}
        <div
          onClick={() => onSelectStatusFilter?.('monitor')}
          className={`p-5 rounded-xl bg-[#121B2B] border transition-all cursor-pointer flex flex-col justify-between group relative overflow-hidden ${
            activeStatusFilter === 'monitor'
              ? 'border-[#F4B740] shadow-lg shadow-[#F4B740]/10'
              : 'border-[#182337] hover:border-[#F4B740]/50'
          }`}
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#F4B740]" />
          <div>
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#F4B740] font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                Monitor
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#F4B740]/10 text-[#F4B740] border border-[#F4B740]/20">
                Watchlist
              </span>
            </div>

            <div className="flex items-baseline gap-2 mt-3">
              <span className="text-4xl sm:text-5xl font-extrabold text-[#F4B740] tabular-nums font-mono">
                {monitorCount}
              </span>
              <span className="text-xs text-[#8D99AB]">Athletes</span>
            </div>

            <div className="flex items-center gap-1.5 mt-2 flex-wrap">
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#070B14] text-[#F4B740] border border-[#182337]">
                ATH004
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#070B14] text-[#F4B740] border border-[#182337]">
                ATH007
              </span>
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-[#182337] flex items-center justify-between text-xs text-[#8D99AB]">
            <span className="text-[11px] font-mono text-[#F4B740]">Elevated Load</span>
            <span className="text-[#F4B740] font-mono text-xs group-hover:translate-x-0.5 transition-transform">
              Review →
            </span>
          </div>
        </div>

        {/* 4. ATTENTION (Action Required Card) */}
        <div
          onClick={() => onSelectStatusFilter?.('attention')}
          className={`p-5 rounded-xl bg-[#121B2B] border transition-all cursor-pointer flex flex-col justify-between group relative overflow-hidden ${
            activeStatusFilter === 'attention'
              ? 'border-[#FF5C67] shadow-lg shadow-[#FF5C67]/15'
              : 'border-[#FF5C67]/40 hover:border-[#FF5C67]'
          }`}
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#FF5C67]" />
          <div>
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-[#FF5C67] font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5" />
                Attention
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#FF5C67]/15 text-[#FF5C67] border border-[#FF5C67]/30 animate-pulse">
                Action Req
              </span>
            </div>

            <div className="flex items-baseline gap-2 mt-3">
              <span className="text-4xl sm:text-5xl font-extrabold text-[#FF5C67] tabular-nums font-mono">
                {attentionCount}
              </span>
              <span className="text-xs text-[#8D99AB]">Athletes</span>
            </div>

            <div className="flex items-center gap-1.5 mt-2 flex-wrap">
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#070B14] text-[#FF5C67] border border-[#FF5C67]/30 font-semibold">
                ATH001
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#070B14] text-[#FF5C67] border border-[#FF5C67]/30 font-semibold">
                ATH009
              </span>
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-[#182337] flex items-center justify-between text-xs text-[#8D99AB]">
            <span className="text-[11px] font-mono text-[#FF5C67]">High Fatigue Drift</span>
            <span className="text-[#FF5C67] font-mono text-xs font-semibold group-hover:translate-x-0.5 transition-transform">
              Triage →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
