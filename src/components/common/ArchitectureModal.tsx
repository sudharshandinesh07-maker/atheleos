import React from 'react';
import { X, Layers, Cpu, Activity, Zap, CheckCircle2, ShieldCheck, Database, Smartphone } from 'lucide-react';

interface ArchitectureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ArchitectureModal: React.FC<ArchitectureModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const nodes = [
    {
      title: 'Users & Wearable Sensors',
      badge: 'Capture Layer',
      icon: Smartphone,
      desc: 'GPS telemetry (10Hz Catapult/STATSports), optical heart rate (Whoop/Oura), force plates, and morning check-ins.',
      metrics: '12 Active Athletes · 10,000+ data points/day',
    },
    {
      title: 'Web & Mobile Client Interface',
      badge: 'React 19 SPA',
      icon: Activity,
      desc: 'Mobile-first athlete check-in sliders & desktop coach performance console running with zero layout shift.',
      metrics: 'Ultra-low latency · Responsive viewport',
    },
    {
      title: 'Data Ingestion & Normalization',
      badge: 'Biometric Pipeline',
      icon: Database,
      desc: 'Multi-stream time-series alignment of Training Load (AU), Sleep latency/REM, perceived soreness & match volume.',
      metrics: 'Timestamp sync · Automated outlier pruning',
    },
    {
      title: 'Analytics Engine & ACWR Modeling',
      badge: 'Sports Science Core',
      icon: Layers,
      desc: 'Calculates Acute:Chronic Workload Ratios (ACWR), exponentially weighted moving averages (EWMA), and z-score drifts.',
      metrics: '48h Acute load · 28d Chronic baseline',
    },
    {
      title: 'Feature & Performance Insight Engine',
      badge: 'Pattern Recognition',
      icon: Cpu,
      desc: 'Identifies uncoupled load-recovery divergence, sleep deficiency thresholds, and position-specific risk clustering.',
      metrics: 'Decoupling detection · Microcycle variance',
    },
    {
      title: 'AI Agent & Alert Dispatch Engine',
      badge: 'ATHLETEOS Intelligence',
      icon: Zap,
      desc: 'Generates structured synthetic reasoning: Evidence matrix, sports-science rationale, and actionable review directives.',
      metrics: 'Real-time signal clustering · Contextual guidance',
    },
    {
      title: 'Coach Decision Experience',
      badge: 'Observation & Action',
      icon: ShieldCheck,
      desc: 'Actionable squad readiness grid, single-athlete deep dives, attention triage, and tactical load modulation.',
      metrics: 'Observe · Understand · Act',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0D1422] border border-[#182337] rounded-xl shadow-2xl p-6 md:p-8 text-[#F4F7FB]">
        {/* Header */}
        <div className="flex items-start justify-between pb-6 border-b border-[#182337]">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#42D9FF]">
              <span className="w-2 h-2 rounded-full bg-[#42D9FF] animate-ping" />
              Technical Architecture
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#F4F7FB] mt-1">
              ATHLETEOS Intelligence Pipeline
            </h2>
            <p className="text-sm text-[#8D99AB] mt-1">
              End-to-end telemetry capture, ACWR algorithmic modeling, and AI-driven coaching triage.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#8D99AB] hover:text-[#F4F7FB] hover:bg-[#182337] rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Pipeline Diagram */}
        <div className="py-6 space-y-4">
          {nodes.map((node, index) => {
            const Icon = node.icon;
            const isLast = index === nodes.length - 1;
            return (
              <div key={index} className="relative">
                <div className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-[#121B2B] hover:bg-[#182337]/70 border border-[#182337] rounded-lg transition-colors gap-3">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg bg-[#070B14] border border-[#182337] text-[#7167FF] shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-mono text-[#5D697B]">0{index + 1}.</span>
                        <h4 className="text-base font-semibold text-[#F4F7FB]">{node.title}</h4>
                        <span className="text-[11px] font-mono px-2 py-0.5 bg-[#070B14] text-[#42D9FF] border border-[#182337] rounded">
                          {node.badge}
                        </span>
                      </div>
                      <p className="text-xs text-[#8D99AB] mt-1 leading-relaxed">{node.desc}</p>
                    </div>
                  </div>
                  <div className="text-left md:text-right shrink-0 pt-1 md:pt-0">
                    <span className="text-xs font-mono text-[#27D69A] bg-[#27D69A]/10 px-2.5 py-1 rounded border border-[#27D69A]/20 block md:inline-block">
                      {node.metrics}
                    </span>
                  </div>
                </div>

                {!isLast && (
                  <div className="flex justify-center my-1">
                    <div className="w-0.5 h-4 bg-gradient-to-b from-[#7167FF] to-[#42D9FF]/50" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="pt-4 border-t border-[#182337] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5D697B]">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#27D69A]" />
            <span>Frontend Prototype Simulation · Full state modeled in React 19</span>
          </div>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2 text-xs font-medium text-white bg-[#182337] hover:bg-[#25354e] rounded-lg transition-colors border border-[#25354e]"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
