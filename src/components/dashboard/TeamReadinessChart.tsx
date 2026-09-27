import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Athlete } from '../../types';
import { getTeamAggregatedTrend } from '../../data/mockData';
import { Activity, SlidersHorizontal } from 'lucide-react';

interface TeamReadinessChartProps {
  athletes: Athlete[];
}

export const TeamReadinessChart: React.FC<TeamReadinessChartProps> = ({ athletes }) => {
  const [timeRange, setTimeRange] = useState<'7D' | '14D' | '30D'>('7D');
  const [activeMetrics, setActiveMetrics] = useState({
    readiness: true,
    trainingLoad: true,
    recovery: true,
  });

  const daysCount = timeRange === '7D' ? 7 : timeRange === '14D' ? 14 : 30;
  const chartData = getTeamAggregatedTrend(athletes, daysCount);

  const toggleMetric = (key: 'readiness' | 'trainingLoad' | 'recovery') => {
    // Keep at least one active
    const activeCount = Object.values(activeMetrics).filter(Boolean).length;
    if (activeMetrics[key] && activeCount <= 1) return;
    setActiveMetrics(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-[#0D1422] border border-[#182337] rounded-xl p-5 md:p-6 shadow-sm">
      {/* Chart Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#182337] gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#7167FF]" />
            <h2 className="text-base md:text-lg font-bold tracking-tight text-[#F4F7FB]">
              Team Readiness
            </h2>
          </div>
          <p className="text-xs text-[#8D99AB] mt-0.5">
            {timeRange === '7D' ? '7-day' : timeRange === '14D' ? '14-day' : '30-day'} performance trend
            across squad
          </p>
        </div>

        {/* Time range selector & Metric toggles */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Metric Toggles */}
          <div className="flex items-center gap-1 bg-[#070B14] p-1 border border-[#182337] rounded-lg">
            <button
              onClick={() => toggleMetric('readiness')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-all flex items-center gap-1.5 ${
                activeMetrics.readiness
                  ? 'bg-[#7167FF]/20 text-[#7167FF] border border-[#7167FF]/40'
                  : 'text-[#5D697B] hover:text-[#8D99AB]'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#7167FF]" />
              <span>Readiness</span>
            </button>

            <button
              onClick={() => toggleMetric('trainingLoad')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-all flex items-center gap-1.5 ${
                activeMetrics.trainingLoad
                  ? 'bg-[#42D9FF]/20 text-[#42D9FF] border border-[#42D9FF]/40'
                  : 'text-[#5D697B] hover:text-[#8D99AB]'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#42D9FF]" />
              <span>Load</span>
            </button>

            <button
              onClick={() => toggleMetric('recovery')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-all flex items-center gap-1.5 ${
                activeMetrics.recovery
                  ? 'bg-[#27D69A]/20 text-[#27D69A] border border-[#27D69A]/40'
                  : 'text-[#5D697B] hover:text-[#8D99AB]'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#27D69A]" />
              <span>Recovery</span>
            </button>
          </div>

          {/* Time range pills */}
          <div className="flex items-center bg-[#070B14] p-1 border border-[#182337] rounded-lg">
            {(['7D', '14D', '30D'] as const).map(range => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-2.5 py-1 text-xs font-mono font-medium rounded transition-colors ${
                  timeRange === range
                    ? 'bg-[#182337] text-[#F4F7FB]'
                    : 'text-[#8D99AB] hover:text-[#F4F7FB]'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="h-64 sm:h-72 w-full pt-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="readinessGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7167FF" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#7167FF" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="loadGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#42D9FF" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#42D9FF" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="recoveryGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#27D69A" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#27D69A" stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#182337" vertical={false} />

            <XAxis
              dataKey="date"
              stroke="#5D697B"
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: '#182337' }}
            />
            <YAxis
              domain={[40, 100]}
              stroke="#5D697B"
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: '#182337' }}
              tickFormatter={v => `${v}`}
            />

            <Tooltip
              content={({ active, payload, label }) => {
                if (!active || !payload || !payload.length) return null;
                return (
                  <div className="bg-[#070B14] border border-[#182337] rounded-lg p-3 shadow-xl text-xs space-y-1.5 font-mono">
                    <div className="font-semibold text-[#F4F7FB] border-b border-[#182337] pb-1">
                      {label}
                    </div>
                    {payload.map((entry, index) => (
                      <div key={index} className="flex items-center justify-between gap-4">
                        <span className="flex items-center gap-1.5" style={{ color: entry.color }}>
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: entry.color }}
                          />
                          {entry.name}:
                        </span>
                        <span className="font-bold text-[#F4F7FB]">{entry.value}</span>
                      </div>
                    ))}
                  </div>
                );
              }}
            />

            {activeMetrics.readiness && (
              <Area
                type="monotone"
                dataKey="readiness"
                name="Readiness"
                stroke="#7167FF"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#readinessGrad)"
              />
            )}
            {activeMetrics.trainingLoad && (
              <Area
                type="monotone"
                dataKey="trainingLoad"
                name="Training Load"
                stroke="#42D9FF"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#loadGrad)"
              />
            )}
            {activeMetrics.recovery && (
              <Area
                type="monotone"
                dataKey="recovery"
                name="Recovery"
                stroke="#27D69A"
                strokeWidth={1.5}
                strokeDasharray="4 2"
                fillOpacity={1}
                fill="url(#recoveryGrad)"
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Chart Footer Insight */}
      <div className="mt-3 pt-3 border-t border-[#182337] flex flex-wrap items-center justify-between text-xs text-[#8D99AB] gap-2">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-[#7167FF]" />
          <span>Squad ACWR baseline balanced at 1.12 · 2 athletes deviating above 1.35 threshold</span>
        </div>
        <span className="font-mono text-[11px] text-[#5D697B]">Telemetry synced 4m ago</span>
      </div>
    </div>
  );
};
