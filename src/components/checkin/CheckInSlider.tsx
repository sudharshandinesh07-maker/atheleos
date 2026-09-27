import React from 'react';

interface CheckInSliderProps {
  label: string;
  description: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  lowLabel?: string;
  highLabel?: string;
  invertColors?: boolean; // If true, 1 is good (green) and 10 is bad (red) like fatigue/soreness/stress
}

export const CheckInSlider: React.FC<CheckInSliderProps> = ({
  label,
  description,
  value,
  min = 1,
  max = 10,
  onChange,
  lowLabel = 'Low',
  highLabel = 'High',
  invertColors = false,
}) => {
  // Compute color based on whether high is good or bad
  const getBadgeColor = () => {
    if (invertColors) {
      // 1-3 is good (green), 4-6 is moderate (yellow), 7-10 is bad (red)
      if (value <= 3) return 'text-[#27D69A] bg-[#27D69A]/10 border-[#27D69A]/30';
      if (value <= 6) return 'text-[#F4B740] bg-[#F4B740]/10 border-[#F4B740]/30';
      return 'text-[#FF5C67] bg-[#FF5C67]/10 border-[#FF5C67]/30';
    } else {
      // 1-4 is bad (red), 5-7 is moderate (yellow), 8-10 is good (green)
      if (value <= 4) return 'text-[#FF5C67] bg-[#FF5C67]/10 border-[#FF5C67]/30';
      if (value <= 7) return 'text-[#F4B740] bg-[#F4B740]/10 border-[#F4B740]/30';
      return 'text-[#27D69A] bg-[#27D69A]/10 border-[#27D69A]/30';
    }
  };

  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="p-4 sm:p-5 rounded-xl bg-[#0D1422] border border-[#182337] space-y-3 shadow-sm hover:border-[#25354e] transition-colors">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm sm:text-base font-semibold text-[#F4F7FB]">{label}</h4>
          <p className="text-xs text-[#8D99AB] mt-0.5">{description}</p>
        </div>

        {/* Selected value prominently displayed */}
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center font-mono font-extrabold text-lg border transition-all ${getBadgeColor()}`}
        >
          {value}
        </div>
      </div>

      {/* Interactive Range Input */}
      <div className="pt-2 relative">
        <input
          type="range"
          min={min}
          max={max}
          step={1}
          value={value}
          onChange={e => onChange(Number(e.target.value))}
          className="w-full h-2.5 bg-[#182337] rounded-lg appearance-none cursor-pointer accent-[#7167FF] focus:outline-none"
        />

        {/* Slider tick labels */}
        <div className="flex items-center justify-between text-[11px] font-mono text-[#5D697B] mt-1.5 px-0.5">
          <span>{min} ({lowLabel})</span>
          <span className="text-[#8D99AB]">{value} / {max}</span>
          <span>{max} ({highLabel})</span>
        </div>
      </div>
    </div>
  );
};
