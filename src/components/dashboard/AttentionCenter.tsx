import React from 'react';
import { AttentionItem } from '../../types';
import { AlertCircle, AlertTriangle, ArrowRight, ShieldAlert } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';

interface AttentionCenterProps {
  attentionItems: AttentionItem[];
  onSelectAthlete: (athleteId: string) => void;
  onAskAIAboutAthlete?: (athleteId: string) => void;
}

export const AttentionCenter: React.FC<AttentionCenterProps> = ({
  attentionItems,
  onSelectAthlete,
  onAskAIAboutAthlete,
}) => {
  return (
    <div className="bg-[#0D1422] border border-[#182337] rounded-xl p-5 md:p-6 shadow-sm">
      <div className="flex items-center justify-between pb-4 border-b border-[#182337]">
        <div className="flex items-center gap-2.5">
          <div className="p-1 rounded bg-[#FF5C67]/15 text-[#FF5C67]">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-bold tracking-tight text-[#F4F7FB]">
              Attention Center
            </h2>
            <p className="text-xs text-[#8D99AB]">High-priority performance deviations requiring coach review</p>
          </div>
        </div>
        <span className="text-xs font-mono text-[#FF5C67] bg-[#FF5C67]/10 px-2 py-0.5 rounded border border-[#FF5C67]/20">
          {attentionItems.length} Flagged
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {attentionItems.map(item => {
          const isAttention = item.status === 'attention';
          return (
            <div
              key={item.id}
              onClick={() => onSelectAthlete(item.athleteId)}
              className={`p-4 rounded-lg bg-[#121B2B] border transition-all cursor-pointer group flex flex-col justify-between hover:shadow-lg ${
                isAttention
                  ? 'border-[#FF5C67]/30 hover:border-[#FF5C67]'
                  : 'border-[#F4B740]/30 hover:border-[#F4B740]'
              }`}
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        isAttention ? 'bg-[#FF5C67]' : 'bg-[#F4B740]'
                      } animate-pulse`}
                    />
                    <span className="text-sm font-mono font-bold text-[#F4F7FB] group-hover:text-[#42D9FF] transition-colors">
                      {item.athleteId}
                    </span>
                    <span className="text-xs text-[#8D99AB]">{item.athleteName}</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#5D697B]">{item.position}</span>
                </div>

                {/* Title & Description */}
                <div className="mt-2.5">
                  <h4 className="text-sm font-semibold text-[#F4F7FB] group-hover:text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#8D99AB] mt-1 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Metric pill */}
                <div className="mt-3 p-2 bg-[#070B14] rounded border border-[#182337] text-xs font-mono text-[#F4F7FB]">
                  {item.metricImpact}
                </div>
              </div>

              {/* Action row */}
              <div className="pt-3 mt-3 border-t border-[#182337] flex items-center justify-between text-xs">
                <StatusBadge status={item.status} size="sm" />
                <span className="text-xs font-medium text-[#42D9FF] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  View Profile <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
