import React, { useState } from 'react';
import { Athlete, Signal, AttentionItem } from '../../types';
import { TeamSummary } from './TeamSummary';
import { TeamReadinessChart } from './TeamReadinessChart';
import { RecentSignals } from './RecentSignals';
import { AttentionCenter } from './AttentionCenter';
import { AthleteTable } from './AthleteTable';
import { Sparkles } from 'lucide-react';

interface DashboardViewProps {
  athletes: Athlete[];
  signals: Signal[];
  attentionItems: AttentionItem[];
  onSelectAthlete: (athleteId: string) => void;
  onOpenAI: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  athletes,
  signals,
  attentionItems,
  onSelectAthlete,
  onOpenAI,
}) => {
  const [statusFilter, setStatusFilter] = useState<string>('all');

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Heading & Subtitle */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-[#182337]/60">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#42D9FF] mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#42D9FF]" />
            Squad Readiness Monitor
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#F4F7FB]">
            Today's Team Status
          </h1>
          <p className="text-sm text-[#8D99AB] mt-1">
            Performance intelligence across your squad.
          </p>
        </div>

        {/* AI Insight banner shortcut */}
        <button
          onClick={onOpenAI}
          className="flex items-center gap-2 px-3.5 py-2 bg-gradient-to-r from-[#7167FF]/20 to-[#42D9FF]/20 hover:from-[#7167FF]/30 hover:to-[#42D9FF]/30 border border-[#7167FF]/40 rounded-lg text-xs font-medium text-[#F4F7FB] transition-all shadow-xs self-start sm:self-auto group"
        >
          <Sparkles className="w-4 h-4 text-[#42D9FF] group-hover:rotate-12 transition-transform" />
          <span>Ask ATHLETEOS AI about today's squad →</span>
        </button>
      </div>

      {/* 1. Team Summary Instrumentation */}
      <TeamSummary
        athletes={athletes}
        onSelectStatusFilter={setStatusFilter}
        activeStatusFilter={statusFilter}
      />

      {/* 2. Interactive Charts & Signals Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Team Readiness (8 cols on desktop) */}
        <div className="lg:col-span-8 flex flex-col">
          <TeamReadinessChart athletes={athletes} />
        </div>

        {/* Recent Signals (4 cols on desktop) */}
        <div className="lg:col-span-4 flex flex-col">
          <RecentSignals signals={signals} onSelectAthlete={onSelectAthlete} />
        </div>
      </div>

      {/* 3. Attention Center */}
      <AttentionCenter
        attentionItems={attentionItems}
        onSelectAthlete={onSelectAthlete}
      />

      {/* 4. Team Overview Table with Filters */}
      <AthleteTable
        athletes={athletes}
        onSelectAthlete={onSelectAthlete}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />
    </div>
  );
};
