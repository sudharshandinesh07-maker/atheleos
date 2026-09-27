import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Athlete } from '../../types';

interface PerformanceChartProps {
  athlete: Athlete;
}

export const PerformanceChart: React.FC<PerformanceChartProps> = ({ athlete }) => {
  const [timeRange, setTimeRange] = useState<'7D' | '14D' | '30D'>('7D');
  const [activeMetrics, setActiveMetrics] = useState({
    trainingLoad: true,
    readiness: true,
    sleep: false,
    fatigue: false,
  });

  const history =
    timeRange === '7D'
      ? athlete.history7D
      : timeRange === '14D'
      ? athlete.history14D
      : athlete.history30D;

  const toggleMetric = (key: 'trainingLoad' | 'readiness' | 'sleep' | 'fatigue') => {
    const activeCount = Object.values(activeMetrics).filter(Boolean).length;
    if (activeMetrics[key] && activeCount <= 1) return;
    setActiveMetrics(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-[#0D1422] border border-[#182337] rounded-xl p-5 md:p-6 shadow-sm">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#182337] gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#42D9FF]" />
            <h2 className="text-base md:text-lg font-bold tracking-tight text-[#F4F7FB]">
              Performance Intelligence
            </h2>
          </div>
          <p className="text-xs text-[#8D99AB] mt-0.5">
            Acute training load vs physiological readiness correlation
          </p>
        </div>

        {/* Toggles */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Metric buttons */}
          <div className="flex items-center gap-1 bg-[#070B14] p-1 border border-[#182337] rounded-lg">
            <button
              onClick={() => toggleMetric('trainingLoad')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-all flex items-center gap-1.5 ${
                activeMetrics.trainingLoad
                  ? 'bg-[#42D9FF]/20 text-[#42D9FF] border border-[#42D9FF]/40'
                  : 'text-[#5D697B] hover:text-[#8D99AB]'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#42D9FF]" />
              <span>Training Load</span>
            </button>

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
              onClick={() => toggleMetric('sleep')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-all flex items-center gap-1.5 ${
                activeMetrics.sleep
                  ? 'bg-[#27D69A]/20 text-[#27D69A] border border-[#27D69A]/40'
                  : 'text-[#5D697B] hover:text-[#8D99AB]'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#27D69A]" />
              <span>Sleep</span>
            </button>

            <button
              onClick={() => toggleMetric('fatigue')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-all flex items-center gap-1.5 ${
                activeMetrics.fatigue
                  ? 'bg-[#FF5C67]/20 text-[#FF5C67] border border-[#FF5C67]/40'
                  : 'text-[#5D697B] hover:text-[#8D99AB]'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5C67]" />
              <span>Fatigue</span>
            </button>
          </div>

          {/* Time range selector */}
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
          <LineChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#182337" vertical={false} />

            <XAxis
              dataKey="date"
              stroke="#5D697B"
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: '#182337' }}
            />
            <YAxis
              domain={[0, 100]}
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
                        <span className="font-bold text-[#F4F7FB]">
                          {entry.name === 'Sleep' ? `${entry.value}h` : entry.name === 'Fatigue' ? `${entry.value}/10` : entry.value}
                        </span>
                      </div>
                    ))}
                  </div>
                );
              }}
            />

            {activeMetrics.trainingLoad && (
              <Line
                type="monotone"
                dataKey="trainingLoad"
                name="Training Load"
                stroke="#42D9FF"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#42D9FF' }}
                activeDot={{ r: 5 }}
              />
            )}

            {activeMetrics.readiness && (
              <Line
                type="monotone"
                dataKey="readiness"
                name="Readiness"
                stroke="#7167FF"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#7167FF' }}
                activeDot={{ r: 5 }}
              />
            )}

            {activeMetrics.sleep && (
              <Line
                type="monotone"
                dataKey="sleepHours"
                name="Sleep"
                stroke="#27D69A"
                strokeWidth={2}
                strokeDasharray="4 2"
                dot={{ r: 2.5, fill: '#27D69A' }}
              />
            )}

            {activeMetrics.fatigue && (
              <Line
                type="monotone"
                dataKey="fatigue"
                name="Fatigue"
                stroke="#FF5C67"
                strokeWidth={2}
                strokeDasharray="3 3"
                dot={{ r: 2.5, fill: '#FF5C67' }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Insight Note */}
      <div className="mt-3 pt-3 border-t border-[#182337] flex flex-wrap items-center justify-between text-xs text-[#8D99AB] gap-2">
        <span>Workload divergence: Load curve elevated inverse to Readiness score drift</span>
        <span className="font-mono text-[11px] text-[#42D9FF]">ACWR ratio: 1.48 (Overreach Alert)</span>
      </div>
    </div>
  );
};
