import React from 'react';
import { Athlete } from '../../types';
import { PerformanceMetricCard } from './PerformanceMetricCard';
import { PerformanceChart } from './PerformanceChart';
import { AthleteAIInsight } from './AthleteAIInsight';
import { AthleteTimeline } from './AthleteTimeline';
import { StatusBadge } from '../common/StatusBadge';
import { Clock, ChevronDown, Sparkles, ArrowLeft, ArrowRight, User } from 'lucide-react';

interface AthleteProfileViewProps {
  athlete: Athlete;
  allAthletes: Athlete[];
  onSelectAthlete: (athleteId: string) => void;
  onAskAI: (query: string) => void;
  onBackToDashboard: () => void;
}

export const AthleteProfileView: React.FC<AthleteProfileViewProps> = ({
  athlete,
  allAthletes,
  onSelectAthlete,
  onAskAI,
  onBackToDashboard,
}) => {
  // Sparkline data extractions
  const readinessHistory = athlete.history7D.map(h => h.readiness);
  const loadHistory = athlete.history7D.map(h => h.trainingLoad);
  const sleepHistory = athlete.history7D.map(h => h.sleepHours);
  const fatigueHistory = athlete.history7D.map(h => h.fatigue);

  // Next and previous athletes for convenient cycling
  const currentIndex = allAthletes.findIndex(a => a.id === athlete.id);
  const prevAthlete = allAthletes[(currentIndex - 1 + allAthletes.length) % allAthletes.length];
  const nextAthlete = allAthletes[(currentIndex + 1) % allAthletes.length];

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Bar with Breadcrumbs & Athlete Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#182337] gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={onBackToDashboard}
            className="flex items-center gap-1.5 text-xs font-mono text-[#8D99AB] hover:text-[#F4F7FB] transition-colors py-1 px-2 rounded hover:bg-[#121B2B]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </button>
          <span className="text-[#5D697B]">/</span>
          <span className="text-xs font-mono text-[#42D9FF]">{athlete.id} Profile</span>
        </div>

        {/* Quick athlete switcher */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onSelectAthlete(prevAthlete.id)}
            className="p-1.5 rounded-lg bg-[#0D1422] border border-[#182337] text-[#8D99AB] hover:text-[#F4F7FB] text-xs font-mono flex items-center gap-1"
            title={`Previous: ${prevAthlete.name}`}
          >
            <ArrowLeft className="w-3 h-3" />
            <span className="hidden md:inline">{prevAthlete.id}</span>
          </button>

          <select
            value={athlete.id}
            onChange={e => onSelectAthlete(e.target.value)}
            className="bg-[#0D1422] border border-[#182337] text-xs font-mono font-medium text-[#F4F7FB] rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#7167FF]"
          >
            {allAthletes.map(a => (
              <option key={a.id} value={a.id}>
                {a.id} — {a.name} ({a.position})
              </option>
            ))}
          </select>

          <button
            onClick={() => onSelectAthlete(nextAthlete.id)}
            className="p-1.5 rounded-lg bg-[#0D1422] border border-[#182337] text-[#8D99AB] hover:text-[#F4F7FB] text-xs font-mono flex items-center gap-1"
            title={`Next: ${nextAthlete.name}`}
          >
            <span className="hidden md:inline">{nextAthlete.id}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Athlete Header */}
      <div className="bg-[#0D1422] border border-[#182337] rounded-xl p-5 md:p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#182337] to-[#070B14] border border-[#7167FF]/30 flex items-center justify-center font-mono font-extrabold text-xl text-[#F4F7FB] shrink-0 shadow-inner">
              #{athlete.jerseyNumber}
            </div>

            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F4F7FB] font-mono">
                  {athlete.id}
                </h1>
                <span className="text-xl sm:text-2xl font-bold text-[#F4F7FB]">
                  {athlete.name}
                </span>
                <StatusBadge status={athlete.status} size="md" />
              </div>

              <div className="flex items-center gap-3 mt-1.5 text-xs text-[#8D99AB] flex-wrap">
                <span>{athlete.position}</span>
                <span className="text-[#5D697B]">·</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#5D697B]" />
                  <span>Last check-in: {athlete.lastCheckIn}</span>
                </span>
                <span className="text-[#5D697B]">·</span>
                <span className="text-[#F4F7FB]">{athlete.statusReason}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              onClick={() => onAskAI(`Why is ${athlete.id} declining?`)}
              className="px-3.5 py-2 bg-gradient-to-r from-[#7167FF]/20 to-[#42D9FF]/20 hover:from-[#7167FF]/30 hover:to-[#42D9FF]/30 border border-[#7167FF]/40 rounded-lg text-xs font-semibold text-[#F4F7FB] flex items-center gap-2 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#42D9FF]" />
              <span>Query Athlete AI</span>
            </button>
          </div>
        </div>
      </div>

      {/* Four Major Performance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* READINESS */}
        <PerformanceMetricCard
          label="Readiness"
          value={athlete.readiness}
          deltaText={`${Math.abs(athlete.readinessDelta)}%`}
          trend={athlete.readinessDelta < 0 ? 'down' : 'up'}
          isNegative={athlete.readinessDelta < 0}
          sparklineData={readinessHistory}
          sparklineColor="#7167FF"
          statusIndicatorColor={
            athlete.readiness < 65 ? '#FF5C67' : athlete.readiness < 75 ? '#F4B740' : '#27D69A'
          }
          caption="Physiological readiness"
        />

        {/* TRAINING LOAD */}
        <PerformanceMetricCard
          label="Training Load"
          value={athlete.trainingLoad}
          unit="AU"
          deltaText={`${Math.abs(athlete.trainingLoadDelta)}%`}
          trend={athlete.trainingLoadDelta > 0 ? 'up' : 'down'}
          isNegative={athlete.trainingLoadDelta > 15}
          sparklineData={loadHistory}
          sparklineColor="#42D9FF"
          statusIndicatorColor={athlete.trainingLoad > 80 ? '#F4B740' : '#27D69A'}
          caption="Session workload"
        />

        {/* SLEEP */}
        <PerformanceMetricCard
          label="Sleep"
          value={athlete.sleepHours}
          unit="h"
          deltaText={`${Math.abs(athlete.sleepDelta)}h`}
          trend={athlete.sleepDelta < 0 ? 'down' : 'up'}
          isNegative={athlete.sleepDelta < 0}
          sparklineData={sleepHistory}
          sparklineColor="#27D69A"
          statusIndicatorColor={athlete.sleepHours < 6.5 ? '#FF5C67' : '#27D69A'}
          caption="Total nocturnal sleep"
        />

        {/* FATIGUE */}
        <PerformanceMetricCard
          label="Fatigue"
          value={athlete.fatigue}
          unit="/10"
          deltaText={`${Math.abs(athlete.fatigueDelta)}`}
          trend={athlete.fatigueDelta > 0 ? 'up' : 'down'}
          isNegative={athlete.fatigueDelta > 0}
          sparklineData={fatigueHistory}
          sparklineColor="#FF5C67"
          statusIndicatorColor={athlete.fatigue >= 7 ? '#FF5C67' : '#27D69A'}
          caption="Subjective fatigue"
        />
      </div>

      {/* Performance Intelligence Chart */}
      <PerformanceChart athlete={athlete} />

      {/* Grid: AI Insight Panel + Athlete Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* AI Insight (7 cols) */}
        <div className="lg:col-span-7">
          <AthleteAIInsight athlete={athlete} onAskAI={onAskAI} />
        </div>

        {/* Athlete Timeline (5 cols) */}
        <div className="lg:col-span-5">
          <AthleteTimeline athlete={athlete} />
        </div>
      </div>
    </div>
  );
};
