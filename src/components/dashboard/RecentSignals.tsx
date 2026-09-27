import React from 'react';
import { Signal } from '../../types';
import { Activity, ArrowDown, ArrowUp, ChevronRight, Clock } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';

interface RecentSignalsProps {
  signals: Signal[];
  onSelectAthlete: (athleteId: string) => void;
}

export const RecentSignals: React.FC<RecentSignalsProps> = ({ signals, onSelectAthlete }) => {
  return (
    <div className="bg-[#0D1422] border border-[#182337] rounded-xl p-5 md:p-6 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between pb-4 border-b border-[#182337]">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#42D9FF]" />
            <h2 className="text-base font-bold tracking-tight text-[#F4F7FB]">Recent Signals</h2>
          </div>
          <span className="text-[11px] font-mono text-[#5D697B]">Live Stream</span>
        </div>

        <div className="divide-y divide-[#182337] mt-1">
          {signals.map(signal => {
            const isDown = signal.direction === 'down';
            const isNegative =
              (signal.type === 'readiness' && isDown) ||
              (signal.type === 'sleep' && isDown) ||
              (signal.type === 'trainingLoad' && !isDown) ||
              (signal.type === 'fatigue' && !isDown);

            return (
              <div
                key={signal.id}
                onClick={() => onSelectAthlete(signal.athleteId)}
                className="py-3 px-1.5 hover:bg-[#121B2B] rounded-lg transition-colors cursor-pointer group flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  {/* Direction Badge */}
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                      isNegative
                        ? 'bg-[#FF5C67]/10 border-[#FF5C67]/30 text-[#FF5C67]'
                        : 'bg-[#27D69A]/10 border-[#27D69A]/30 text-[#27D69A]'
                    }`}
                  >
                    {isDown ? <ArrowDown className="w-3.5 h-3.5" /> : <ArrowUp className="w-3.5 h-3.5" />}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-[#F4F7FB] group-hover:text-[#42D9FF] transition-colors">
                        {signal.athleteId}
                      </span>
                      <span className="text-xs text-[#8D99AB]">{signal.athleteName}</span>
                    </div>
                    <div className="text-xs font-mono text-[#F4F7FB] mt-0.5">
                      {signal.deltaText}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="text-right">
                    <span className="text-[11px] font-mono text-[#5D697B] block flex items-center gap-1 justify-end">
                      <Clock className="w-3 h-3 inline" />
                      {signal.timeAgo}
                    </span>
                    <StatusBadge status={signal.status} size="sm" />
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#5D697B] group-hover:text-[#F4F7FB] group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-3 mt-3 border-t border-[#182337] flex items-center justify-between text-xs text-[#8D99AB]">
        <span>Click any signal to jump to athlete dossier</span>
        <span className="font-mono text-[#42D9FF] text-[11px]">4 New / 24h</span>
      </div>
    </div>
  );
};
