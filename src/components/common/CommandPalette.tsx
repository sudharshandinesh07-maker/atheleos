import React, { useState, useEffect, useRef } from 'react';
import { Search, X, User, Activity, AlertTriangle, ArrowRight, Sparkles } from 'lucide-react';
import { Athlete, Signal } from '../../types';
import { StatusBadge } from './StatusBadge';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  athletes: Athlete[];
  signals: Signal[];
  onSelectAthlete: (athleteId: string) => void;
  onSelectRoute: (route: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  athletes,
  signals,
  onSelectAthlete,
  onSelectRoute,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredAthletes = query.trim()
    ? athletes.filter(
        a =>
          a.name.toLowerCase().includes(query.toLowerCase()) ||
          a.id.toLowerCase().includes(query.toLowerCase()) ||
          a.position.toLowerCase().includes(query.toLowerCase())
      )
    : athletes.slice(0, 4);

  const filteredSignals = query.trim()
    ? signals.filter(
        s =>
          s.athleteName.toLowerCase().includes(query.toLowerCase()) ||
          s.athleteId.toLowerCase().includes(query.toLowerCase()) ||
          s.deltaText.toLowerCase().includes(query.toLowerCase())
      )
    : signals.slice(0, 3);

  const quickNav = [
    { label: 'Coach Dashboard', desc: "Today's team status & readiness", route: '/dashboard' },
    { label: 'ATHLETEOS AI Coach', desc: 'Ask performance intelligence questions', route: '/ai-coach' },
    { label: 'Daily Athlete Check-in', desc: 'Log recovery biometrics & soreness', route: '/check-in' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="relative w-full max-w-2xl bg-[#0D1422] border border-[#182337] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#182337] bg-[#121B2B]">
          <Search className="w-5 h-5 text-[#8D99AB] mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search athletes, signals or insights..."
            className="w-full bg-transparent text-[#F4F7FB] placeholder-[#5D697B] text-sm focus:outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 text-[10px] font-mono font-medium text-[#8D99AB] bg-[#070B14] border border-[#182337] rounded">
            ESC
          </kbd>
          <button onClick={onClose} className="p-1 ml-2 text-[#8D99AB] hover:text-[#F4F7FB]">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Container */}
        <div className="overflow-y-auto p-4 space-y-6">
          {/* Quick Nav (if no query) */}
          {!query && (
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#5D697B] mb-2 px-2">
                Quick Navigation
              </div>
              <div className="space-y-1">
                {quickNav.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      onSelectRoute(item.route);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 text-left rounded-lg hover:bg-[#182337] transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <Sparkles className="w-4 h-4 text-[#7167FF] group-hover:text-[#42D9FF] transition-colors" />
                      <div>
                        <div className="text-sm font-medium text-[#F4F7FB]">{item.label}</div>
                        <div className="text-xs text-[#8D99AB]">{item.desc}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#5D697B] group-hover:text-[#F4F7FB] group-hover:translate-x-0.5 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Athletes */}
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#5D697B] mb-2 px-2 flex justify-between">
              <span>Athletes ({filteredAthletes.length})</span>
              <span className="text-[#8D99AB]">Select to view profile</span>
            </div>
            {filteredAthletes.length > 0 ? (
              <div className="space-y-1">
                {filteredAthletes.map(athlete => (
                  <button
                    key={athlete.id}
                    onClick={() => {
                      onSelectAthlete(athlete.id);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 text-left rounded-lg hover:bg-[#182337] transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#070B14] border border-[#182337] flex items-center justify-center text-xs font-mono font-semibold text-[#F4F7FB]">
                        #{athlete.jerseyNumber}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-[#F4F7FB] group-hover:text-[#42D9FF] transition-colors">
                            {athlete.name}
                          </span>
                          <span className="text-xs font-mono text-[#5D697B]">· {athlete.id}</span>
                        </div>
                        <div className="text-xs text-[#8D99AB]">
                          {athlete.position} · Load: {athlete.trainingLoad} AU · Sleep: {athlete.sleepHours}h
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <StatusBadge status={athlete.status} />
                      <div className="text-right">
                        <span className="text-xs font-mono font-medium text-[#F4F7FB]">
                          {athlete.readiness}
                        </span>
                        <span className="text-[10px] text-[#5D697B] block">Readiness</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="px-3 py-2 text-xs text-[#5D697B]">No athletes matching "{query}"</div>
            )}
          </div>

          {/* Signals */}
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#5D697B] mb-2 px-2">
              Recent Signals
            </div>
            <div className="space-y-1">
              {filteredSignals.map(signal => (
                <button
                  key={signal.id}
                  onClick={() => {
                    onSelectAthlete(signal.athleteId);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 text-left rounded-lg hover:bg-[#182337] transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Activity className="w-4 h-4 text-[#8D99AB]" />
                    <span className="text-xs font-mono font-medium text-[#F4F7FB]">
                      {signal.athleteId}
                    </span>
                    <span className="text-xs text-[#8D99AB]">· {signal.deltaText}</span>
                  </div>
                  <span className="text-[11px] text-[#5D697B] font-mono">{signal.timeAgo}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 border-t border-[#182337] bg-[#070B14] flex items-center justify-between text-[11px] text-[#5D697B]">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>ESC Close</span>
          </div>
          <span className="font-mono text-[#7167FF]">ATHLETEOS Search</span>
        </div>
      </div>
    </div>
  );
};
