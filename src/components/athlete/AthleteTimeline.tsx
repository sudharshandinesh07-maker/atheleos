import React from 'react';
import { Athlete } from '../../types';
import { ClipboardCheck, TrendingUp, AlertTriangle, Dumbbell } from 'lucide-react';

interface AthleteTimelineProps {
  athlete: Athlete;
}

export const AthleteTimeline: React.FC<AthleteTimelineProps> = ({ athlete }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'checkin':
        return <ClipboardCheck className="w-3.5 h-3.5 text-[#27D69A]" />;
      case 'load':
        return <Dumbbell className="w-3.5 h-3.5 text-[#42D9FF]" />;
      case 'alert':
        return <AlertTriangle className="w-3.5 h-3.5 text-[#FF5C67]" />;
      default:
        return <TrendingUp className="w-3.5 h-3.5 text-[#7167FF]" />;
    }
  };

  return (
    <div className="bg-[#0D1422] border border-[#182337] rounded-xl p-5 md:p-6 shadow-sm">
      <div className="flex items-center justify-between pb-4 border-b border-[#182337]">
        <h3 className="text-base font-bold tracking-tight text-[#F4F7FB]">
          Athlete Timeline
        </h3>
        <span className="text-xs font-mono text-[#5D697B]">Chronological Events</span>
      </div>

      <div className="mt-4 relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[1px] before:bg-[#182337]">
        {athlete.timeline.map((event, index) => {
          return (
            <div key={index} className="relative group">
              {/* Dot on the vertical line */}
              <div className="absolute -left-[29px] top-1 w-4 h-4 rounded-full bg-[#0D1422] border border-[#182337] flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7167FF]" />
              </div>

              {/* Event card */}
              <div className="bg-[#121B2B] border border-[#182337] rounded-lg p-3 group-hover:border-[#25354e] transition-colors">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {getIcon(event.type)}
                    <span className="text-xs font-semibold text-[#F4F7FB]">
                      {event.title}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-[#5D697B] shrink-0">
                    {event.time}
                  </span>
                </div>
                <p className="text-xs text-[#8D99AB] mt-1 leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
