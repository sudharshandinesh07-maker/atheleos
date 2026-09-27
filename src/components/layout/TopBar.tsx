import React, { useState } from 'react';
import { Search, Bell, Sparkles, Menu, Cpu, AlertCircle, CheckCircle, ExternalLink } from 'lucide-react';
import { Signal, AttentionItem } from '../../types';

interface TopBarProps {
  title: string;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
  onOpenAI: () => void;
  onOpenArchitecture: () => void;
  onSelectAthlete: (athleteId: string) => void;
  signals: Signal[];
  attentionItems: AttentionItem[];
}

export const TopBar: React.FC<TopBarProps> = ({
  title,
  onOpenSearch,
  onOpenMobileMenu,
  onOpenAI,
  onOpenArchitecture,
  onSelectAthlete,
  signals,
  attentionItems,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="h-16 px-4 md:px-8 bg-[#070B14] border-b border-[#182337] flex items-center justify-between sticky top-0 z-30">
      {/* Left: Mobile Toggle + Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="md:hidden p-2 text-[#8D99AB] hover:text-[#F4F7FB] hover:bg-[#121B2B] rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-lg md:text-xl font-bold tracking-tight text-[#F4F7FB] truncate">
            {title}
          </h1>
        </div>
      </div>

      {/* Right: Search + Notifications + AI shortcut + Coach Avatar */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Search Command Input Trigger */}
        <button
          onClick={onOpenSearch}
          className="flex items-center gap-2.5 px-3 py-1.5 bg-[#0D1422] hover:bg-[#121B2B] border border-[#182337] hover:border-[#7167FF]/40 rounded-lg text-xs text-[#8D99AB] hover:text-[#F4F7FB] transition-all w-36 sm:w-64 md:w-72 justify-between group"
        >
          <div className="flex items-center gap-2 truncate">
            <Search className="w-3.5 h-3.5 text-[#5D697B] group-hover:text-[#42D9FF] shrink-0" />
            <span className="truncate">Search athletes, signals...</span>
          </div>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono text-[#5D697B] bg-[#070B14] border border-[#182337] rounded group-hover:text-[#8D99AB]">
            ⌘ K
          </kbd>
        </button>

        {/* Technical Architecture Trigger */}
        <button
          onClick={onOpenArchitecture}
          title="System Architecture"
          className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 bg-[#0D1422] hover:bg-[#121B2B] border border-[#182337] text-xs font-mono text-[#42D9FF] rounded-lg transition-colors"
        >
          <Cpu className="w-3.5 h-3.5" />
          <span>System Pipeline</span>
        </button>

        {/* AI Quick Shortcut */}
        <button
          onClick={onOpenAI}
          title="Open ATHLETEOS AI"
          className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-[#7167FF]/15 to-[#42D9FF]/15 hover:from-[#7167FF]/25 hover:to-[#42D9FF]/25 border border-[#7167FF]/40 rounded-lg text-xs font-medium text-[#F4F7FB] transition-all shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#42D9FF]" />
          <span className="hidden sm:inline">Ask AI</span>
        </button>

        {/* Notifications Popover Trigger */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-[#8D99AB] hover:text-[#F4F7FB] hover:bg-[#121B2B] rounded-lg transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {attentionItems.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF5C67] ring-2 ring-[#070B14]" />
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-[#0D1422] border border-[#182337] rounded-xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="p-3 border-b border-[#182337] flex items-center justify-between bg-[#121B2B]">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-[#F4F7FB]">Active Attention Alerts</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 bg-[#FF5C67]/20 text-[#FF5C67] rounded">
                    {attentionItems.length} High Priority
                  </span>
                </div>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-xs text-[#8D99AB] hover:text-[#F4F7FB]"
                >
                  Close
                </button>
              </div>

              <div className="p-2 divide-y divide-[#182337] max-h-80 overflow-y-auto">
                {attentionItems.map(item => (
                  <div
                    key={item.id}
                    onClick={() => {
                      onSelectAthlete(item.athleteId);
                      setShowNotifications(false);
                    }}
                    className="p-2.5 hover:bg-[#182337]/70 rounded-lg cursor-pointer transition-colors space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#FF5C67]" />
                        <span className="text-xs font-bold text-[#F4F7FB]">{item.athleteId}</span>
                        <span className="text-xs text-[#8D99AB]">· {item.athleteName}</span>
                      </div>
                      <span className="text-[10px] font-mono text-[#5D697B]">{item.position}</span>
                    </div>
                    <p className="text-xs text-[#8D99AB] leading-tight">{item.description}</p>
                    <div className="text-[11px] font-mono text-[#42D9FF] pt-0.5 flex items-center gap-1">
                      <span>{item.metricImpact}</span>
                      <ExternalLink className="w-3 h-3 ml-auto opacity-70" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-2 bg-[#070B14] border-t border-[#182337] text-center">
                <button
                  onClick={() => {
                    setShowNotifications(false);
                    onOpenAI();
                  }}
                  className="text-xs text-[#7167FF] hover:text-[#42D9FF] font-medium"
                >
                  Triage with ATHLETEOS AI →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Coach Avatar */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#182337] to-[#121B2B] border border-[#7167FF]/40 flex items-center justify-center font-mono text-xs font-semibold text-[#F4F7FB] ring-1 ring-white/10 shrink-0">
          EM
        </div>
      </div>
    </header>
  );
};
