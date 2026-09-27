import { Athlete, Signal, AttentionItem, DayMetric } from '../types';

// Helper to generate dates
const getPastDateStr = (daysAgo: number): { date: string; day: string } => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return {
    date: `${monthNames[d.getMonth()]} ${d.getDate()}`,
    day: dayNames[d.getDay()],
  };
};

export const generateHistory = (
  baseReadiness: number,
  baseLoad: number,
  baseSleep: number,
  baseFatigue: number,
  trendType: 'declining' | 'stable' | 'peaking',
  count: number
): DayMetric[] => {
  const list: DayMetric[] = [];
  for (let i = count - 1; i >= 0; i--) {
    const { date, day } = getPastDateStr(i);
    let rMod = 0;
    let lMod = 0;
    let sMod = 0;
    let fMod = 0;

    if (trendType === 'declining') {
      // Recent days have declining readiness and spiking load
      const progression = (count - i) / count; // 0 to 1
      rMod = -Math.round(progression * 14) + (i % 2 === 0 ? 2 : -2);
      lMod = Math.round(progression * 16) + (i % 3 === 0 ? 3 : -1);
      sMod = -(progression * 1.0) + (i % 2 === 0 ? 0.2 : -0.2);
      fMod = Math.round(progression * 2.5);
    } else if (trendType === 'peaking') {
      const progression = (count - i) / count;
      rMod = Math.round(progression * 8) + (i % 2 === 0 ? 1 : -1);
      lMod = -Math.round(progression * 6) + (i % 2 === 0 ? 2 : 0);
      sMod = (progression * 0.5);
      fMod = -Math.round(progression * 1.5);
    } else {
      // Stable normal fluctuations
      rMod = (i % 3 === 0 ? 2 : i % 2 === 0 ? -1 : 1);
      lMod = (i % 2 === 0 ? 2 : -2);
      sMod = (i % 2 === 0 ? 0.1 : -0.1);
      fMod = (i % 4 === 0 ? 1 : 0);
    }

    const readiness = Math.min(98, Math.max(45, baseReadiness + rMod));
    const trainingLoad = Math.min(98, Math.max(30, baseLoad + lMod));
    const sleepHours = Number((Math.min(9.5, Math.max(5.0, baseSleep + sMod))).toFixed(1));
    const fatigue = Math.min(10, Math.max(1, baseFatigue + fMod));
    const recovery = Math.min(98, Math.max(40, Math.round((readiness * 0.7) + (sleepHours * 4))));

    list.push({
      date,
      day,
      readiness,
      trainingLoad,
      recovery,
      sleepHours,
      fatigue,
      soreness: Math.min(10, Math.max(1, fatigue - 1 + (i % 2))),
      stress: Math.min(10, Math.max(1, Math.round(fatigue * 0.8))),
    });
  }
  return list;
};

export const INITIAL_ATHLETES: Athlete[] = [
  {
    id: 'ATH001',
    name: 'Marcus Vance',
    position: 'Striker',
    jerseyNumber: 9,
    status: 'attention',
    statusReason: 'Workload spike with acute readiness drop',
    readiness: 61,
    readinessDelta: -12,
    trainingLoad: 82,
    trainingLoadDelta: 18,
    sleepHours: 6.4,
    sleepDelta: -0.8,
    fatigue: 7,
    fatigueDelta: 2,
    lastCheckIn: 'Today, 7:42 AM',
    notes: 'Reported high hamstrings tightness after matchday drill. Sleep duration down 48min.',
    history7D: generateHistory(73, 64, 7.2, 5, 'declining', 7),
    history14D: generateHistory(74, 63, 7.3, 5, 'declining', 14),
    history30D: generateHistory(75, 62, 7.4, 5, 'declining', 30),
    timeline: [
      { time: 'Today 7:42 AM', title: 'Check-in submitted', description: 'Fatigue 7/10, Soreness 8/10, Sleep 6.4h', type: 'checkin' },
      { time: 'Yesterday 4:15 PM', title: 'Training load increased', description: 'Session load reached 82 AU (+18% above 7d average)', type: 'load' },
      { time: 'Sep 25 8:30 AM', title: 'Readiness decreased', description: 'Readiness metric dropped below threshold to 61', type: 'alert' },
      { time: 'Sep 24 3:00 PM', title: 'High training session', description: 'High-speed running volume exceeded 850m in transition drills', type: 'load' },
    ],
  },
  {
    id: 'ATH002',
    name: 'Elena Rostova',
    position: 'Center Midfield',
    jerseyNumber: 10,
    status: 'stable',
    statusReason: 'Optimal adaptation across loading cycles',
    readiness: 84,
    readinessDelta: 4,
    trainingLoad: 68,
    trainingLoadDelta: -2,
    sleepHours: 8.1,
    sleepDelta: 0.4,
    fatigue: 3,
    fatigueDelta: -1,
    lastCheckIn: 'Today, 7:15 AM',
    notes: 'High heart rate recovery consistency. Clean recovery markers.',
    history7D: generateHistory(81, 70, 7.8, 4, 'peaking', 7),
    history14D: generateHistory(80, 70, 7.7, 4, 'peaking', 14),
    history30D: generateHistory(79, 69, 7.7, 4, 'peaking', 30),
    timeline: [
      { time: 'Today 7:15 AM', title: 'Check-in submitted', description: 'Fatigue 3/10, Soreness 3/10, Sleep 8.1h', type: 'checkin' },
      { time: 'Yesterday 5:00 PM', title: 'Regeneration session', description: 'Completed scheduled hydrotherapy and mobility', type: 'recovery' },
      { time: 'Sep 25 3:45 PM', title: 'Tactical scrimmage', description: 'Workload strictly within aerobic threshold band', type: 'load' },
    ],
  },
  {
    id: 'ATH003',
    name: 'David Kalu',
    position: 'Center Back',
    jerseyNumber: 4,
    status: 'stable',
    statusReason: 'Balanced physical output',
    readiness: 78,
    readinessDelta: 1,
    trainingLoad: 72,
    trainingLoadDelta: 3,
    sleepHours: 7.6,
    sleepDelta: 0.0,
    fatigue: 4,
    fatigueDelta: 0,
    lastCheckIn: 'Today, 7:30 AM',
    notes: 'Load tolerance stable. Sprint mechanics symmetrical.',
    history7D: generateHistory(77, 70, 7.6, 4, 'stable', 7),
    history14D: generateHistory(77, 71, 7.6, 4, 'stable', 14),
    history30D: generateHistory(76, 71, 7.5, 4, 'stable', 30),
    timeline: [
      { time: 'Today 7:30 AM', title: 'Check-in submitted', description: 'Fatigue 4/10, Soreness 4/10, Sleep 7.6h', type: 'checkin' },
      { time: 'Yesterday 3:30 PM', title: 'Strength session completed', description: 'Eccentric hamstring loading completed as planned', type: 'load' },
    ],
  },
  {
    id: 'ATH004',
    name: 'Lucas Silva',
    position: 'Left Winger',
    jerseyNumber: 7,
    status: 'monitor',
    statusReason: 'Training load elevated above recent baseline',
    readiness: 69,
    readinessDelta: -7,
    trainingLoad: 88,
    trainingLoadDelta: 24,
    sleepHours: 6.9,
    sleepDelta: -0.4,
    fatigue: 6,
    fatigueDelta: 1,
    lastCheckIn: 'Today, 8:05 AM',
    notes: 'Cumulative sprint distance +28% over 3 days. Recommend monitoring deceleration count.',
    history7D: generateHistory(76, 68, 7.3, 5, 'declining', 7),
    history14D: generateHistory(77, 66, 7.4, 5, 'declining', 14),
    history30D: generateHistory(78, 65, 7.4, 5, 'declining', 30),
    timeline: [
      { time: 'Today 8:05 AM', title: 'Check-in submitted', description: 'Fatigue 6/10, Soreness 6/10, Sleep 6.9h', type: 'checkin' },
      { time: 'Yesterday 5:45 PM', title: 'Sprint drill spike', description: 'High-speed decel count reached 38 in wing transition drill', type: 'load' },
      { time: 'Sep 25 11:00 AM', title: 'Physio alert triggered', description: 'Workload ratio ACWR calculated at 1.48 (caution zone)', type: 'alert' },
    ],
  },
  {
    id: 'ATH005',
    name: 'Matteo Rossi',
    position: 'Sweeper / CB',
    jerseyNumber: 3,
    status: 'stable',
    statusReason: 'Peak readiness index',
    readiness: 91,
    readinessDelta: 5,
    trainingLoad: 64,
    trainingLoadDelta: -5,
    sleepHours: 8.4,
    sleepDelta: 0.6,
    fatigue: 2,
    fatigueDelta: -1,
    lastCheckIn: 'Today, 6:50 AM',
    notes: 'Exemplary neuromuscular readiness scores in counter-movement jump.',
    history7D: generateHistory(86, 67, 8.0, 3, 'peaking', 7),
    history14D: generateHistory(85, 66, 7.9, 3, 'peaking', 14),
    history30D: generateHistory(84, 65, 7.9, 3, 'peaking', 30),
    timeline: [
      { time: 'Today 6:50 AM', title: 'Check-in submitted', description: 'Fatigue 2/10, Soreness 2/10, Sleep 8.4h', type: 'checkin' },
      { time: 'Yesterday 2:30 PM', title: 'Pre-match activation', description: 'CMJ height +4.2cm above individual baseline', type: 'recovery' },
    ],
  },
  {
    id: 'ATH006',
    name: 'Julian Thorne',
    position: 'Goalkeeper',
    jerseyNumber: 1,
    status: 'stable',
    statusReason: 'Reaction latency and sleep consistent',
    readiness: 88,
    readinessDelta: 2,
    trainingLoad: 58,
    trainingLoadDelta: -4,
    sleepHours: 8.2,
    sleepDelta: 0.3,
    fatigue: 3,
    fatigueDelta: 0,
    lastCheckIn: 'Today, 7:10 AM',
    notes: 'Reaction test latency 182ms (prime band). No joint fatigue.',
    history7D: generateHistory(86, 60, 8.0, 3, 'stable', 7),
    history14D: generateHistory(86, 59, 8.0, 3, 'stable', 14),
    history30D: generateHistory(85, 59, 8.0, 3, 'stable', 30),
    timeline: [
      { time: 'Today 7:10 AM', title: 'Check-in submitted', description: 'Fatigue 3/10, Soreness 2/10, Sleep 8.2h', type: 'checkin' },
      { time: 'Yesterday 10:30 AM', title: 'Goalkeeper specific drill', description: 'Dive impact symmetry verified at 99%', type: 'load' },
    ],
  },
  {
    id: 'ATH007',
    name: 'Tariq Chen',
    position: 'Forward / Winger',
    jerseyNumber: 11,
    status: 'monitor',
    statusReason: 'Sleep deficiency impacting perceived recovery',
    readiness: 64,
    readinessDelta: -9,
    trainingLoad: 76,
    trainingLoadDelta: 8,
    sleepHours: 5.8,
    sleepDelta: -1.4,
    fatigue: 6,
    fatigueDelta: 2,
    lastCheckIn: 'Today, 8:20 AM',
    notes: 'Reported travel disturbance affecting circadian alignment.',
    history7D: generateHistory(73, 70, 7.1, 4, 'declining', 7),
    history14D: generateHistory(74, 69, 7.2, 4, 'declining', 14),
    history30D: generateHistory(75, 68, 7.2, 4, 'declining', 30),
    timeline: [
      { time: 'Today 8:20 AM', title: 'Check-in submitted', description: 'Fatigue 6/10, Soreness 5/10, Sleep 5.8h', type: 'checkin' },
      { time: 'Yesterday 9:15 PM', title: 'Sleep alert logged', description: 'Sleep duration fell below 6.0h threshold', type: 'alert' },
    ],
  },
  {
    id: 'ATH008',
    name: 'Noah Lindqvist',
    position: 'Box-to-Box Midfield',
    jerseyNumber: 8,
    status: 'stable',
    statusReason: 'Consistent aerobic recovery kinetics',
    readiness: 82,
    readinessDelta: 3,
    trainingLoad: 70,
    trainingLoadDelta: 0,
    sleepHours: 7.9,
    sleepDelta: 0.2,
    fatigue: 4,
    fatigueDelta: -1,
    lastCheckIn: 'Today, 7:25 AM',
    notes: 'Heart rate variability (HRV) baseline at 78ms. Ready for full minutes.',
    history7D: generateHistory(80, 70, 7.8, 4, 'stable', 7),
    history14D: generateHistory(79, 70, 7.7, 4, 'stable', 14),
    history30D: generateHistory(79, 69, 7.7, 4, 'stable', 30),
    timeline: [
      { time: 'Today 7:25 AM', title: 'Check-in submitted', description: 'Fatigue 4/10, Soreness 3/10, Sleep 7.9h', type: 'checkin' },
    ],
  },
  {
    id: 'ATH009',
    name: 'Samuel Okafor',
    position: 'Left Fullback',
    jerseyNumber: 2,
    status: 'attention',
    statusReason: 'Cumulative overload with elevated muscle soreness',
    readiness: 58,
    readinessDelta: -15,
    trainingLoad: 85,
    trainingLoadDelta: 19,
    sleepHours: 6.1,
    sleepDelta: -1.1,
    fatigue: 8,
    fatigueDelta: 3,
    lastCheckIn: 'Today, 7:55 AM',
    notes: 'Reported adductor tightness (8/10). High explosive acceleration count.',
    history7D: generateHistory(73, 68, 7.2, 5, 'declining', 7),
    history14D: generateHistory(74, 67, 7.3, 5, 'declining', 14),
    history30D: generateHistory(75, 66, 7.3, 5, 'declining', 30),
    timeline: [
      { time: 'Today 7:55 AM', title: 'Check-in submitted', description: 'Fatigue 8/10, Soreness 8/10, Sleep 6.1h', type: 'checkin' },
      { time: 'Yesterday 4:45 PM', title: 'Sprint volume threshold exceeded', description: 'High-speed running exceeded individual limit by 22%', type: 'alert' },
      { time: 'Sep 25 2:00 PM', title: 'High-load tactical drill', description: 'Continuous defensive press simulation', type: 'load' },
    ],
  },
  {
    id: 'ATH010',
    name: 'Christian Bale',
    position: 'Right Fullback',
    jerseyNumber: 5,
    status: 'stable',
    statusReason: 'Stable adaptation curve',
    readiness: 86,
    readinessDelta: 4,
    trainingLoad: 66,
    trainingLoadDelta: -3,
    sleepHours: 8.0,
    sleepDelta: 0.5,
    fatigue: 3,
    fatigueDelta: -1,
    lastCheckIn: 'Today, 7:05 AM',
    notes: 'Recovery scores elevated. Full aerobic capacity available.',
    history7D: generateHistory(82, 68, 7.7, 4, 'stable', 7),
    history14D: generateHistory(81, 68, 7.6, 4, 'stable', 14),
    history30D: generateHistory(80, 67, 7.6, 4, 'stable', 30),
    timeline: [
      { time: 'Today 7:05 AM', title: 'Check-in submitted', description: 'Fatigue 3/10, Soreness 3/10, Sleep 8.0h', type: 'checkin' },
    ],
  },
  {
    id: 'ATH011',
    name: 'Liam O\'Connor',
    position: 'Defensive Midfield',
    jerseyNumber: 6,
    status: 'stable',
    statusReason: 'Workload consistent with microcycle target',
    readiness: 79,
    readinessDelta: 1,
    trainingLoad: 74,
    trainingLoadDelta: 2,
    sleepHours: 7.7,
    sleepDelta: 0.1,
    fatigue: 4,
    fatigueDelta: 0,
    lastCheckIn: 'Today, 7:35 AM',
    notes: 'Heart rate recovery within 90 seconds of sprint exhaustion.',
    history7D: generateHistory(78, 72, 7.6, 4, 'stable', 7),
    history14D: generateHistory(77, 71, 7.5, 4, 'stable', 14),
    history30D: generateHistory(76, 71, 7.5, 4, 'stable', 30),
    timeline: [
      { time: 'Today 7:35 AM', title: 'Check-in submitted', description: 'Fatigue 4/10, Soreness 4/10, Sleep 7.7h', type: 'checkin' },
    ],
  },
  {
    id: 'ATH012',
    name: 'Kai Tanaka',
    position: 'Attacking Midfield',
    jerseyNumber: 14,
    status: 'stable',
    statusReason: 'High metabolic readiness index',
    readiness: 83,
    readinessDelta: 2,
    trainingLoad: 71,
    trainingLoadDelta: 1,
    sleepHours: 7.8,
    sleepDelta: 0.3,
    fatigue: 4,
    fatigueDelta: -1,
    lastCheckIn: 'Today, 7:18 AM',
    notes: 'Agility drills show 0% asymmetry. Well prepared for competition.',
    history7D: generateHistory(81, 70, 7.6, 4, 'stable', 7),
    history14D: generateHistory(80, 70, 7.5, 4, 'stable', 14),
    history30D: generateHistory(80, 69, 7.5, 4, 'stable', 30),
    timeline: [
      { time: 'Today 7:18 AM', title: 'Check-in submitted', description: 'Fatigue 4/10, Soreness 3/10, Sleep 7.8h', type: 'checkin' },
    ],
  },
];

export const INITIAL_SIGNALS: Signal[] = [
  {
    id: 'SIG001',
    athleteId: 'ATH001',
    athleteName: 'Marcus Vance',
    type: 'readiness',
    direction: 'down',
    deltaText: '↓ Readiness (-12%)',
    timeAgo: '12 min ago',
    status: 'attention',
  },
  {
    id: 'SIG002',
    athleteId: 'ATH004',
    athleteName: 'Lucas Silva',
    type: 'trainingLoad',
    direction: 'up',
    deltaText: '↑ Training Load (+24%)',
    timeAgo: '34 min ago',
    status: 'monitor',
  },
  {
    id: 'SIG003',
    athleteId: 'ATH007',
    athleteName: 'Tariq Chen',
    type: 'sleep',
    direction: 'down',
    deltaText: '↓ Sleep (5.8h, -1.4h)',
    timeAgo: '1 hr ago',
    status: 'monitor',
  },
  {
    id: 'SIG004',
    athleteId: 'ATH009',
    athleteName: 'Samuel Okafor',
    type: 'fatigue',
    direction: 'up',
    deltaText: '↑ Fatigue (8/10, +3)',
    timeAgo: '2 hrs ago',
    status: 'attention',
  },
];

export const INITIAL_ATTENTION_ITEMS: AttentionItem[] = [
  {
    id: 'ATT001',
    athleteId: 'ATH001',
    athleteName: 'Marcus Vance',
    position: 'Striker',
    status: 'attention',
    title: 'Readiness declining',
    description: 'Training load increased 18% while recovery indicators moved downward.',
    metricImpact: 'Readiness: 61 (↓ 12%) · Workload: 82 AU',
    urgency: 'high',
  },
  {
    id: 'ATT002',
    athleteId: 'ATH004',
    athleteName: 'Lucas Silva',
    position: 'Left Winger',
    status: 'monitor',
    title: 'Training load elevated',
    description: 'Current workload above recent baseline. Sprint deceleration count spiked.',
    metricImpact: 'Training Load: 88 (↑ 24%) · ACWR 1.48',
    urgency: 'medium',
  },
  {
    id: 'ATT003',
    athleteId: 'ATH009',
    athleteName: 'Samuel Okafor',
    position: 'Left Fullback',
    status: 'attention',
    title: 'Acute adductor fatigue',
    description: 'Reported soreness 8/10 following back-to-back high intensity transition blocks.',
    metricImpact: 'Fatigue: 8/10 (↑ 3) · Sleep 6.1h',
    urgency: 'high',
  },
];

// Aggregated Team Trend Data for 7D, 14D, 30D
export const getTeamAggregatedTrend = (athletes: Athlete[], daysCount: number) => {
  const aggregated: { date: string; day: string; readiness: number; trainingLoad: number; recovery: number }[] = [];
  
  for (let d = daysCount - 1; d >= 0; d--) {
    const { date, day } = getPastDateStr(d);
    let totalReadiness = 0;
    let totalLoad = 0;
    let totalRecovery = 0;

    athletes.forEach(a => {
      const history = daysCount === 7 ? a.history7D : daysCount === 14 ? a.history14D : a.history30D;
      const targetIndex = history.length - 1 - d;
      const metric = history[Math.max(0, Math.min(history.length - 1, targetIndex))];
      if (metric) {
        totalReadiness += metric.readiness;
        totalLoad += metric.trainingLoad;
        totalRecovery += metric.recovery;
      }
    });

    aggregated.push({
      date,
      day,
      readiness: Math.round(totalReadiness / athletes.length),
      trainingLoad: Math.round(totalLoad / athletes.length),
      recovery: Math.round(totalRecovery / athletes.length),
    });
  }

  return aggregated;
};
