import React from 'react';
import { Sparkles, ArrowRight, CheckCircle, HelpCircle } from 'lucide-react';
import { Athlete } from '../../types';

interface AthleteAIInsightProps {
  athlete: Athlete;
  onAskAI: (query: string) => void;
}

export const AthleteAIInsight: React.FC<AthleteAIInsightProps> = ({ athlete, onAskAI }) => {
  const isAttention = athlete.status === 'attention';

  const defaultContent = isAttention
    ? 'Recent training load increased while readiness decreased. Sleep duration also declined during the same period.'
    : athlete.status === 'monitor'
    ? 'Workload parameters are trending upward near threshold boundary. Recovery latency slightly elongated.'
    : 'Readiness and recovery trajectories remain well-synchronized with scheduled microcycle volume.';

  const defaultWhyItMatters = isAttention
    ? 'Training demand has increased while recovery-related indicators have moved downward.'
    : athlete.status === 'monitor'
    ? 'Acute workload spikes without sufficient nocturnal sleep elevation increase soft-tissue strain risk.'
    : 'Neuromuscular readiness is stable, allowing for full scheduled intensity or tactical progression.';

  const defaultReviews = isAttention
    ? [
        'Review recent training volume',
        'Review sleep consistency',
        'Check athlete-reported soreness',
        'Compare upcoming workload',
      ]
    : athlete.status === 'monitor'
    ? [
        'Review upcoming deceleration drill reps',
        'Assess sleep hygiene timing',
        'Check morning isometric force readings',
      ]
    : [
        'Maintain planned matchday microcycle',
        'Preserve current active recovery cadence',
      ];

  const handleAskAI = () => {
    onAskAI(`Why is ${athlete.id} declining?`);
  };

  return (
    <div className="rounded-xl bg-[#0D1422] border border-[#7167FF]/30 p-5 md:p-6 relative overflow-hidden shadow-md">
      {/* Subtle Indigo/Cyan Gradient Accent on Top border */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#7167FF] via-[#42D9FF] to-[#7167FF]" />

      {/* Header and Label */}
      <div className="flex items-center justify-between pb-4 border-b border-[#182337]">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-gradient-to-br from-[#7167FF]/20 to-[#42D9FF]/20 border border-[#7167FF]/40 text-[#42D9FF]">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold tracking-tight text-[#F4F7FB] flex items-center gap-2">
              ATHLETEOS AI
              <span className="text-[10px] font-mono px-1.5 py-0.2 bg-[#7167FF]/15 text-[#42D9FF] rounded border border-[#7167FF]/30">
                ACTIVE
              </span>
            </h3>
            <span className="text-[11px] font-mono text-[#7167FF] tracking-wider uppercase font-semibold">
              Performance Insight
            </span>
          </div>
        </div>

        <span className="text-[11px] font-mono text-[#5D697B]">
          Ref: {athlete.id} Biometrics
        </span>
      </div>

      {/* Core Insight Content */}
      <div className="py-4">
        <p className="text-sm text-[#F4F7FB] font-medium leading-relaxed">
          "{defaultContent}"
        </p>

        {/* Why this matters */}
        <div className="mt-4 p-3.5 rounded-lg bg-[#121B2B] border border-[#182337]">
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#42D9FF] font-semibold mb-1">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Why this matters</span>
          </div>
          <p className="text-xs text-[#8D99AB] leading-relaxed">
            {defaultWhyItMatters}
          </p>
        </div>

        {/* Suggested Review List */}
        <div className="mt-4">
          <div className="text-xs font-mono uppercase tracking-wider text-[#8D99AB] mb-2 font-semibold">
            Suggested Review
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {defaultReviews.map((rev, index) => (
              <div
                key={index}
                className="flex items-center gap-2 p-2 bg-[#070B14] rounded border border-[#182337] text-xs text-[#F4F7FB]"
              >
                <CheckCircle className="w-3.5 h-3.5 text-[#27D69A] shrink-0" />
                <span>{rev}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="pt-3 border-t border-[#182337] flex items-center justify-between">
        <span className="text-xs text-[#5D697B]">
          Simulated AI query for {athlete.name}
        </span>
        <button
          onClick={handleAskAI}
          className="px-4 py-2 bg-gradient-to-r from-[#7167FF] to-[#42D9FF] hover:opacity-95 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 shadow-sm transition-all group"
        >
          <span>Ask ATHLETEOS AI</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};
