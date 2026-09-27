import React from 'react';
import { LayoutDashboard, Users, Sparkles, ClipboardCheck } from 'lucide-react';

interface MobileNavProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  selectedAthleteId?: string;
}

export const MobileNav: React.FC<MobileNavProps> = ({
  currentRoute,
  onNavigate,
  selectedAthleteId = 'ATH001',
}) => {
  const isRouteActive = (route: string) => {
    if (route.startsWith('/athletes')) {
      return currentRoute.startsWith('/athletes');
    }
    return currentRoute === route;
  };

  const navItems = [
    {
      label: 'Dashboard',
      route: '/dashboard',
      icon: LayoutDashboard,
    },
    {
      label: 'Profile',
      route: `/athletes/${selectedAthleteId}`,
      icon: Users,
    },
    {
      label: 'AI Coach',
      route: '/ai-coach',
      icon: Sparkles,
      highlight: true,
    },
    {
      label: 'Check-in',
      route: '/check-in',
      icon: ClipboardCheck,
    },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-14 bg-[#0D1422]/95 backdrop-blur-lg border-t border-[#182337] flex items-center justify-around px-2 z-40">
      {navItems.map(item => {
        const Icon = item.icon;
        const active = isRouteActive(item.route);

        return (
          <button
            key={item.route}
            onClick={() => onNavigate(item.route)}
            className={`flex flex-col items-center justify-center flex-1 h-full py-1 transition-all ${
              active
                ? item.highlight
                  ? 'text-[#42D9FF]'
                  : 'text-[#7167FF]'
                : 'text-[#8D99AB] hover:text-[#F4F7FB]'
            }`}
          >
            <div className="relative">
              <Icon className={`w-4 h-4 ${active && item.highlight ? 'text-[#42D9FF]' : ''}`} />
              {active && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-current" />
              )}
            </div>
            <span className="text-[10px] font-medium tracking-tight mt-0.5">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
