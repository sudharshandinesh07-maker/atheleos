import React from 'react';
import {
  LayoutDashboard,
  Users,
  Activity,
  Dumbbell,
  HeartPulse,
  Trophy,
  Sparkles,
  Lightbulb,
  Bell,
  ClipboardCheck,
  User,
  Settings,
  Cpu,
  LogOut,
} from 'lucide-react';

interface SidebarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  onOpenArchitecture: () => void;
  selectedAthleteId?: string;
  notificationCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentRoute,
  onNavigate,
  onOpenArchitecture,
  selectedAthleteId = 'ATH001',
  notificationCount,
}) => {
  const isRouteActive = (route: string) => {
    if (route.startsWith('/athletes/')) {
      return currentRoute.startsWith('/athletes');
    }
    return currentRoute === route;
  };

  return (
    <aside className="w-64 h-screen bg-[#0D1422] border-r border-[#182337] flex flex-col justify-between shrink-0 select-none overflow-y-auto">
      {/* Brand Header */}
      <div>
        <div className="h-16 px-6 flex items-center gap-3 border-b border-[#182337]">
          {/* Geometric Logo Mark */}
          <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-[#7167FF] to-[#42D9FF] p-[1.5px] shadow-sm flex items-center justify-center">
            <div className="w-full h-full bg-[#070B14] rounded-[7px] flex items-center justify-center">
              <div className="w-3.5 h-3.5 rotate-45 border-2 border-[#42D9FF] flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-[#7167FF] -rotate-45" />
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-[#F4F7FB]">
              ATHLETE<span className="text-[#42D9FF]">OS</span>
            </span>
            <span className="text-[10px] font-mono tracking-widest text-[#5D697B] uppercase">
              Performance Intelligence
            </span>
          </div>
        </div>

        {/* Navigation Sections */}
        <div className="px-3 py-4 space-y-6">
          {/* OVERVIEW */}
          <div>
            <div className="px-3 mb-2 text-[11px] font-mono font-medium uppercase tracking-wider text-[#5D697B]">
              Overview
            </div>
            <nav className="space-y-0.5">
              <button
                onClick={() => onNavigate('/dashboard')}
                className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isRouteActive('/dashboard')
                    ? 'bg-[#182337] text-[#F4F7FB] border-l-2 border-[#7167FF]'
                    : 'text-[#8D99AB] hover:text-[#F4F7FB] hover:bg-[#121B2B]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <LayoutDashboard className={`w-4 h-4 ${isRouteActive('/dashboard') ? 'text-[#7167FF]' : ''}`} />
                  <span>Dashboard</span>
                </div>
              </button>

              <button
                onClick={() => onNavigate(`/athletes/${selectedAthleteId}`)}
                className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isRouteActive('/athletes')
                    ? 'bg-[#182337] text-[#F4F7FB] border-l-2 border-[#7167FF]'
                    : 'text-[#8D99AB] hover:text-[#F4F7FB] hover:bg-[#121B2B]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Users className={`w-4 h-4 ${isRouteActive('/athletes') ? 'text-[#7167FF]' : ''}`} />
                  <span>Athletes</span>
                </div>
                <span className="text-[11px] font-mono text-[#5D697B]">12</span>
              </button>

              <button
                onClick={() => onNavigate('/dashboard')}
                className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-[#8D99AB] hover:text-[#F4F7FB] hover:bg-[#121B2B] rounded-lg transition-colors"
              >
                <Activity className="w-4 h-4" />
                <span>Performance</span>
              </button>

              <button
                onClick={() => onNavigate(`/athletes/${selectedAthleteId}`)}
                className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-[#8D99AB] hover:text-[#F4F7FB] hover:bg-[#121B2B] rounded-lg transition-colors"
              >
                <Dumbbell className="w-4 h-4" />
                <span>Training</span>
              </button>

              <button
                onClick={() => onNavigate('/check-in')}
                className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-[#8D99AB] hover:text-[#F4F7FB] hover:bg-[#121B2B] rounded-lg transition-colors"
              >
                <HeartPulse className="w-4 h-4" />
                <span>Wellness</span>
              </button>

              <button
                onClick={() => onNavigate('/dashboard')}
                className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-[#8D99AB] hover:text-[#F4F7FB] hover:bg-[#121B2B] rounded-lg transition-colors"
              >
                <Trophy className="w-4 h-4" />
                <span>Matches</span>
              </button>
            </nav>
          </div>

          {/* INTELLIGENCE */}
          <div>
            <div className="px-3 mb-2 text-[11px] font-mono font-medium uppercase tracking-wider text-[#5D697B]">
              Intelligence
            </div>
            <nav className="space-y-0.5">
              <button
                onClick={() => onNavigate('/ai-coach')}
                className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-all ${
                  isRouteActive('/ai-coach')
                    ? 'bg-gradient-to-r from-[#7167FF]/20 to-[#42D9FF]/10 text-[#F4F7FB] border-l-2 border-[#42D9FF]'
                    : 'text-[#8D99AB] hover:text-[#F4F7FB] hover:bg-[#121B2B]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Sparkles className={`w-4 h-4 ${isRouteActive('/ai-coach') ? 'text-[#42D9FF]' : 'text-[#7167FF]'}`} />
                  <span className="font-semibold">AI Coach</span>
                </div>
                <span className="text-[10px] font-mono px-1.5 py-0.5 bg-[#7167FF]/20 text-[#42D9FF] rounded border border-[#7167FF]/30">
                  AGENT
                </span>
              </button>

              <button
                onClick={() => onNavigate('/ai-coach')}
                className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-[#8D99AB] hover:text-[#F4F7FB] hover:bg-[#121B2B] rounded-lg transition-colors"
              >
                <Lightbulb className="w-4 h-4" />
                <span>Insights</span>
              </button>

              <button
                onClick={() => onNavigate('/dashboard')}
                className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-[#8D99AB] hover:text-[#F4F7FB] hover:bg-[#121B2B] rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Bell className="w-4 h-4" />
                  <span>Alerts</span>
                </div>
                {notificationCount > 0 && (
                  <span className="text-[10px] font-mono px-1.5 py-0.2 bg-[#FF5C67]/20 text-[#FF5C67] rounded border border-[#FF5C67]/30">
                    {notificationCount}
                  </span>
                )}
              </button>
            </nav>
          </div>

          {/* ATHLETE */}
          <div>
            <div className="px-3 mb-2 text-[11px] font-mono font-medium uppercase tracking-wider text-[#5D697B]">
              Athlete Experience
            </div>
            <nav className="space-y-0.5">
              <button
                onClick={() => onNavigate('/check-in')}
                className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isRouteActive('/check-in')
                    ? 'bg-[#182337] text-[#F4F7FB] border-l-2 border-[#7167FF]'
                    : 'text-[#8D99AB] hover:text-[#F4F7FB] hover:bg-[#121B2B]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <ClipboardCheck className={`w-4 h-4 ${isRouteActive('/check-in') ? 'text-[#27D69A]' : ''}`} />
                  <span>Daily Check-in</span>
                </div>
                <span className="text-[10px] font-mono text-[#27D69A] bg-[#27D69A]/10 px-1.5 py-0.5 rounded">
                  MOBILE
                </span>
              </button>

              <button
                onClick={() => onNavigate(`/athletes/${selectedAthleteId}`)}
                className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isRouteActive('/athletes')
                    ? 'bg-[#182337] text-[#F4F7FB] border-l-2 border-[#7167FF]'
                    : 'text-[#8D99AB] hover:text-[#F4F7FB] hover:bg-[#121B2B]'
                }`}
              >
                <User className="w-4 h-4" />
                <span>Profile ({selectedAthleteId})</span>
              </button>
            </nav>
          </div>
        </div>
      </div>

      {/* Bottom Profile & System Section */}
      <div className="p-3 border-t border-[#182337] space-y-1">
        {/* Architecture Showcase Button */}
        <button
          onClick={onOpenArchitecture}
          className="w-full flex items-center justify-between px-3 py-2 text-xs font-mono text-[#42D9FF] hover:bg-[#182337] rounded-lg transition-colors border border-[#42D9FF]/20"
        >
          <div className="flex items-center gap-2">
            <Cpu className="w-3.5 h-3.5" />
            <span>Architecture Model</span>
          </div>
          <span className="text-[10px] px-1 bg-[#42D9FF]/10 rounded">INFO</span>
        </button>

        {/* Coach Profile Card */}
        <div className="pt-2 px-3 py-2 flex items-center justify-between rounded-lg bg-[#121B2B] border border-[#182337]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#182337] border border-[#7167FF]/40 flex items-center justify-center font-mono text-xs font-semibold text-[#F4F7FB]">
              EM
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-[#F4F7FB] leading-tight">Coach Miller</span>
              <span className="text-[10px] text-[#8D99AB] leading-tight">High Performance Dir.</span>
            </div>
          </div>
          <button
            onClick={() => onNavigate('/dashboard')}
            title="Settings"
            className="text-[#8D99AB] hover:text-[#F4F7FB] p-1"
          >
            <Settings className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
};
