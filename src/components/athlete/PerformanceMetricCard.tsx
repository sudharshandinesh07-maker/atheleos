import React from 'react';
import { ArrowDown, ArrowUp, Minus } from 'lucide-react';
import { Sparkline } from '../common/Sparkline';

interface PerformanceMetricCardProps {
  label: string;
  value: string | number;
  unit?: string;
  deltaText: string;
  trend: 'up' | 'down' | 'neutral';
  isNegative: boolean; // whether this direction is bad
  sparklineData: number[];
  sparklineColor?: string;
  statusIndicatorColor?: string;
  caption?: string;
}

export const PerformanceMetricCard: React.FC<PerformanceMetricCardProps> = ({
  label,
  value,
  unit,
  deltaText,
  trend,
  isNegative,
  sparklineData,
  sparklineColor,
  statusIndicatorColor,
  caption,
}) => {
  return (
    <div className="p-4 md:p-5 rounded-xl bg-[#0D1422] border border-[#182337] hover:border-[#182337]/90 transition-all flex flex-col justify-between relative overflow-hidden group shadow-sm">
      {/* Top row */}
      <div>
        <div className="flex items-center justify-between text-xs font-mono text-[#8D99AB] mb-2">
          <span className="uppercase tracking-wider font-medium">{label}</span>
          {statusIndicatorColor && (
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: statusIndicatorColor }}
            />
          )}
        </div>

        {/* Value and delta */}
        <div className="flex items-baseline justify-between mt-1">
          <div className="flex items-baseline gap-1">
            <span className="text-3xl md:text-4xl font-extrabold text-[#F4F7FB] font-mono tabular-nums tracking-tight">
              {value}
            </span>
            {unit && <span className="text-sm font-mono text-[#8D99AB]">{unit}</span>}
          </div>

          <div
            className={`inline-flex items-center gap-0.5 text-xs font-mono font-medium px-2 py-0.5 rounded ${
              isNegative
                ? 'bg-[#FF5C67]/10 text-[#FF5C67] border border-[#FF5C67]/20'
                : 'bg-[#27D69A]/10 text-[#27D69A] border border-[#27D69A]/20'
            }`}
          >
            {trend === 'down' ? (
              <ArrowDown className="w-3 h-3" />
            ) : trend === 'up' ? (
              <ArrowUp className="w-3 h-3" />
            ) : (
              <Minus className="w-3 h-3" />
            )}
            <span>{deltaText}</span>
          </div>
        </div>
      </div>

      {/* Sparkline and metadata */}
      <div className="mt-4 pt-3 border-t border-[#182337] flex items-center justify-between">
        <span className="text-[11px] text-[#5D697B] font-mono truncate max-w-[120px]">
          {caption || '7d historical trace'}
        </span>
        <div className="shrink-0">
          <Sparkline
            data={sparklineData}
            width={84}
            height={28}
            color={sparklineColor}
            trend={trend}
          />
        </div>
      </div>
    </div>
  );
};
