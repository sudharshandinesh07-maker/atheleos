import React, { useState } from 'react';
import { Athlete, CheckInSubmission } from '../../types';
import { CheckInSlider } from './CheckInSlider';
import { CheckCircle2, ArrowRight, Sparkles, User, RefreshCw, Activity } from 'lucide-react';

interface AthleteCheckInViewProps {
  athletes: Athlete[];
  selectedAthleteId?: string;
  onCheckInSubmit: (submission: CheckInSubmission) => void;
  onBackToDashboard: () => void;
}

export const AthleteCheckInView: React.FC<AthleteCheckInViewProps> = ({
  athletes,
  selectedAthleteId = 'ATH001',
  onCheckInSubmit,
  onBackToDashboard,
}) => {
  const [activeAthleteId, setActiveAthleteId] = useState(selectedAthleteId);
  const [fatigue, setFatigue] = useState<number>(4);
  const [sleepQuality, setSleepQuality] = useState<number>(8);
  const [soreness, setSoreness] = useState<number>(3);
  const [stress, setStress] = useState<number>(3);
  const [perceivedReadiness, setPerceivedReadiness] = useState<number>(8);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [computedScore, setComputedScore] = useState<number>(78);

  const currentAthlete =
    athletes.find(a => a.id === activeAthleteId) || athletes[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Dynamically calculate today's composite readiness score (0-100)
    // Positive factors: sleepQuality, perceivedReadiness
    // Negative factors: fatigue, soreness, stress
    const positiveWeight = (sleepQuality * 10 + perceivedReadiness * 10) / 2; // 10-100
    const negativeImpact = ((fatigue * 10) + (soreness * 10) + (stress * 10)) / 3; // 10-100
    const calculated = Math.min(
      99,
      Math.max(45, Math.round(positiveWeight * 0.7 + (100 - negativeImpact) * 0.3))
    );

    setComputedScore(calculated);
    setIsSubmitted(true);

    onCheckInSubmit({
      athleteId: activeAthleteId,
      date: 'Today',
      fatigue,
      sleepQuality,
      soreness,
      stress,
      readiness: perceivedReadiness,
      computedReadiness: calculated,
    });
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFatigue(4);
    setSleepQuality(8);
    setSoreness(3);
    setStress(3);
    setPerceivedReadiness(8);
  };

  return (
    <div className="max-w-xl mx-auto pb-16 px-2 sm:px-0">
      {/* Athlete Selector Header bar */}
      <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#182337]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#182337] border border-[#7167FF]/30 flex items-center justify-center font-mono font-bold text-xs text-[#F4F7FB]">
            #{currentAthlete.jerseyNumber}
          </div>
          <div>
            <span className="text-xs font-mono text-[#42D9FF] block">
              {currentAthlete.id}
            </span>
            <span className="text-sm font-semibold text-[#F4F7FB]">
              {currentAthlete.name}
            </span>
          </div>
        </div>

        <select
          value={activeAthleteId}
          onChange={e => {
            setActiveAthleteId(e.target.value);
            setIsSubmitted(false);
          }}
          className="bg-[#0D1422] border border-[#182337] text-xs font-mono text-[#8D99AB] rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#7167FF]"
        >
          {athletes.map(a => (
            <option key={a.id} value={a.id}>
              {a.id} — {a.name}
            </option>
          ))}
        </select>
      </div>

      {!isSubmitted ? (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Header */}
          <div className="space-y-1.5 text-center sm:text-left">
            <span className="text-xs font-mono tracking-widest text-[#42D9FF] uppercase font-semibold">
              GOOD MORNING 👋
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F4F7FB]">
              How do you feel today?
            </h1>
            <p className="text-xs sm:text-sm text-[#8D99AB] max-w-lg">
              Your check-in helps your coaching team understand how you're recovering.
            </p>
          </div>

          {/* Form with 5 Sliders */}
          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            {/* 1. Fatigue */}
            <CheckInSlider
              label="Fatigue"
              description="Perceived physical exhaustion upon waking"
              value={fatigue}
              onChange={setFatigue}
              lowLabel="Fresh"
              highLabel="Exhausted"
              invertColors={true}
            />

            {/* 2. Sleep Quality */}
            <CheckInSlider
              label="Sleep Quality"
              description="Restfulness and uninterrupted night recovery"
              value={sleepQuality}
              onChange={setSleepQuality}
              lowLabel="Poor / Restless"
              highLabel="Deep / Rested"
              invertColors={false}
            />

            {/* 3. Soreness */}
            <CheckInSlider
              label="Soreness"
              description="Muscular or tendon tightness and stiffness"
              value={soreness}
              onChange={setSoreness}
              lowLabel="None"
              highLabel="Severe DOMS"
              invertColors={true}
            />

            {/* 4. Stress */}
            <CheckInSlider
              label="Stress"
              description="Mental load, non-training pressures, or anxiety"
              value={stress}
              onChange={setStress}
              lowLabel="Relaxed"
              highLabel="Overwhelmed"
              invertColors={true}
            />

            {/* 5. Readiness */}
            <CheckInSlider
              label="Readiness"
              description="Subjective mental & physical capacity to compete"
              value={perceivedReadiness}
              onChange={setPerceivedReadiness}
              lowLabel="Low Drive"
              highLabel="Game Ready"
              invertColors={false}
            />

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-4 px-6 bg-gradient-to-r from-[#7167FF] to-[#42D9FF] hover:opacity-95 text-white font-bold text-base rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
              >
                <span>Submit Check-in</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* Post-Submission Screen */
        <div className="rounded-2xl bg-[#0D1422] border border-[#27D69A]/30 p-6 sm:p-10 text-center space-y-6 shadow-xl animate-in zoom-in-95 duration-200">
          <div className="w-16 h-16 rounded-full bg-[#27D69A]/15 border border-[#27D69A]/40 flex items-center justify-center mx-auto text-[#27D69A]">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <span className="text-xs font-mono tracking-widest text-[#27D69A] uppercase font-bold">
              CHECK-IN COMPLETE ✓
            </span>
            <h2 className="text-2xl font-bold text-[#F4F7FB]">
              Thank you, {currentAthlete.name.split(' ')[0]}
            </h2>
            <p className="text-xs text-[#8D99AB]">
              "Your responses have been recorded."
            </p>
          </div>

          {/* Computed Score Display */}
          <div className="p-6 rounded-xl bg-[#070B14] border border-[#182337] max-w-xs mx-auto space-y-1">
            <span className="text-xs font-mono uppercase tracking-wider text-[#8D99AB] block">
              Today's Computed Readiness
            </span>
            <div className="text-5xl font-extrabold text-[#F4F7FB] font-mono tracking-tight tabular-nums text-[#27D69A]">
              {computedScore}
            </div>
            <span className="text-[11px] font-mono text-[#5D697B] block pt-1">
              Readiness calibrated from 5 wellness vectors
            </span>
          </div>

          {/* Summary Details */}
          <div className="grid grid-cols-5 gap-2 text-center font-mono text-xs pt-2 border-t border-[#182337]">
            <div className="p-2 bg-[#121B2B] rounded">
              <span className="text-[10px] text-[#5D697B] block">Fatigue</span>
              <span className="font-bold text-[#F4F7FB]">{fatigue}</span>
            </div>
            <div className="p-2 bg-[#121B2B] rounded">
              <span className="text-[10px] text-[#5D697B] block">Sleep</span>
              <span className="font-bold text-[#F4F7FB]">{sleepQuality}</span>
            </div>
            <div className="p-2 bg-[#121B2B] rounded">
              <span className="text-[10px] text-[#5D697B] block">Soreness</span>
              <span className="font-bold text-[#F4F7FB]">{soreness}</span>
            </div>
            <div className="p-2 bg-[#121B2B] rounded">
              <span className="text-[10px] text-[#5D697B] block">Stress</span>
              <span className="font-bold text-[#F4F7FB]">{stress}</span>
            </div>
            <div className="p-2 bg-[#121B2B] rounded">
              <span className="text-[10px] text-[#5D697B] block">Readiness</span>
              <span className="font-bold text-[#F4F7FB]">{perceivedReadiness}</span>
            </div>
          </div>

          {/* Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-center gap-3 justify-center">
            <button
              onClick={onBackToDashboard}
              className="w-full sm:w-auto px-6 py-3 bg-[#182337] hover:bg-[#25354e] text-white text-xs font-semibold rounded-xl transition-all border border-[#25354e] flex items-center justify-center gap-2"
            >
              <span>Back to Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={handleReset}
              className="w-full sm:w-auto px-4 py-3 text-xs text-[#8D99AB] hover:text-[#F4F7FB] flex items-center justify-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Submit Another Check-in</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
