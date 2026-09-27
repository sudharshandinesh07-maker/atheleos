import { AIConversationMessage, Athlete } from '../types';

export interface PredefinedPrompt {
  id: string;
  label: string;
  query: string;
  response: Omit<AIConversationMessage, 'id' | 'timestamp'>;
}

export const PREDEFINED_PROMPTS: PredefinedPrompt[] = [
  {
    id: 'p1',
    label: 'Why is ATH001 declining?',
    query: 'Why is ATH001 declining?',
    response: {
      sender: 'ai',
      text: 'Over the recent period, training load increased while readiness and sleep indicators moved downward. Match-performance indicators also changed during the same period.',
      evidence: {
        trainingLoadDelta: '↑ 18%',
        readinessDelta: '↓ 12%',
        sleepDelta: '↓ 0.8h',
        fatigueDelta: '↑ 2',
      },
      explanation: 'Training demand has increased while recovery-related indicators have moved downward.',
      suggestedReview: [
        'Review recent training volume',
        'Review sleep consistency',
        'Check athlete-reported soreness',
        'Compare upcoming workload',
      ],
      actionLink: {
        label: 'View ATH001 Profile',
        route: '/athletes/ATH001',
      },
    },
  },
  {
    id: 'p2',
    label: 'Who needs attention today?',
    query: 'Who needs attention today?',
    response: {
      sender: 'ai',
      text: 'Two athletes are flagged for Attention today (ATH001 and ATH009), while two additional athletes (ATH004 and ATH007) are in Monitor status due to acute volume spikes and sleep disruption.',
      evidence: {
        trainingLoadDelta: 'ATH001 (+18%) & ATH009 (+19%)',
        readinessDelta: 'Squad Floor: 58 (ATH009)',
        sleepDelta: 'ATH007: 5.8h (-1.4h)',
        fatigueDelta: '2 athletes > 7/10',
      },
      explanation: 'ATH001 and ATH009 present combined mechanical overload with uncompensated autonomic recovery. ATH004 should be capped during high-speed decel work today.',
      suggestedReview: [
        'Place ATH001 & ATH009 on modified low-impact regeneration',
        'Limit ATH004 sprint drill decel reps by 30%',
        'Schedule post-session sleep hygiene check with ATH007',
        'Re-evaluate counter-movement jump (CMJ) prior to matchday',
      ],
      actionLink: {
        label: 'Inspect Squad Attention Center',
        route: '/dashboard',
      },
    },
  },
  {
    id: 'p3',
    label: 'Which athletes have increasing fatigue?',
    query: 'Which athletes have increasing fatigue?',
    response: {
      sender: 'ai',
      text: 'Fatigue metrics have increased sharply for ATH009 (+3 to 8/10), ATH001 (+2 to 7/10), and ATH007 (+2 to 6/10) over the past 48 hours following tactical intensity blocks.',
      evidence: {
        trainingLoadDelta: 'High-speed sprint load +22%',
        readinessDelta: 'Squad Avg: 78.3 (↓ 2.1)',
        sleepDelta: 'Sleep avg 6.1h in group',
        fatigueDelta: 'Fatigue up +2.1 avg',
      },
      explanation: 'Continuous pressing drills in transition sessions without 48-hour deload has compressed neuromuscular recovery cycles in wing and forward units.',
      suggestedReview: [
        'Assess subjective adductor & hamstring tightness in morning screening',
        'Sub out flagged athletes during final 20 minutes of scrimmage',
        'Target hydrotherapy protocols for ATH001 and ATH009',
        'Review individual microcycle periodization curves',
      ],
      actionLink: {
        label: 'View ATH009 Profile',
        route: '/athletes/ATH009',
      },
    },
  },
  {
    id: 'p4',
    label: 'Compare training load and readiness.',
    query: 'Compare training load and readiness across the squad.',
    response: {
      sender: 'ai',
      text: 'Squad-wide inverse correlation detected: where 7-day training load exceeded 80 AU (arbitrary units), athlete readiness experienced an average decline of 14.2%.',
      evidence: {
        trainingLoadDelta: 'High Load (>80 AU): 3 Athletes',
        readinessDelta: 'Low Readiness (<70): 4 Athletes',
        sleepDelta: 'Average Sleep: 7.3h',
        fatigueDelta: 'Load/Readiness Ratio: 1.34',
      },
      explanation: 'When acute workload spikes exceed chronic workload baseline (ACWR > 1.4), physical readiness predictably plummets unless offset by 8+ hours sleep and active recovery.',
      suggestedReview: [
        'Implement 48-hour recovery buffer between high-speed running sessions',
        'Differentiate individual threshold ceilings between midfield and defenders',
        'Ensure nutrition and sleep consistency protocols prior to matchday -2',
      ],
      actionLink: {
        label: 'View Interactive Team Readiness',
        route: '/dashboard',
      },
    },
  },
  {
    id: 'p5',
    label: "Show my team's biggest changes.",
    query: "Show my team's biggest performance changes this week.",
    response: {
      sender: 'ai',
      text: 'The largest positive inflection is Matteo Rossi (ATH005, readiness +5% to 91), while the sharpest decline is Samuel Okafor (ATH009, readiness -15% to 58) accompanied by Marcus Vance (ATH001, -12%).',
      evidence: {
        trainingLoadDelta: 'ATH004: +24% load spike',
        readinessDelta: 'ATH009: -15% readiness drop',
        sleepDelta: 'ATH007: -1.4h sleep deficit',
        fatigueDelta: 'ATH005: Peak readiness 91',
      },
      explanation: 'Defenders and central midfield are demonstrating positive aerobic adaptation, whereas transition players (wings/strikers) bear the physical cost of aggressive counter-press reps.',
      suggestedReview: [
        'Schedule targeted recovery for forward pressing unit',
        'Maintain current loading strategy for backline (ATH003, ATH005)',
        'Check ATH004 neuromuscular fatigue on force plate before next session',
      ],
      actionLink: {
        label: 'Review Full Team Table',
        route: '/dashboard',
      },
    },
  },
];

export const generateDynamicAIResponse = (userQuery: string, athletes: Athlete[]): Omit<AIConversationMessage, 'id' | 'timestamp'> => {
  const q = userQuery.toLowerCase();

  // Check if matches an athlete specifically
  const matchedAthlete = athletes.find(a => 
    q.includes(a.id.toLowerCase()) || 
    q.includes(a.name.toLowerCase().split(' ')[0]) || 
    q.includes(a.name.toLowerCase())
  );

  if (matchedAthlete) {
    const isAttention = matchedAthlete.status === 'attention';
    const isMonitor = matchedAthlete.status === 'monitor';
    return {
      sender: 'ai',
      text: `Performance analysis for ${matchedAthlete.name} (${matchedAthlete.id}, ${matchedAthlete.position}): Currently evaluated at ${matchedAthlete.status.toUpperCase()} status with a Readiness score of ${matchedAthlete.readiness} (${matchedAthlete.readinessDelta >= 0 ? '+' : ''}${matchedAthlete.readinessDelta}%).`,
      evidence: {
        trainingLoadDelta: `${matchedAthlete.trainingLoadDelta >= 0 ? '↑' : '↓'} ${Math.abs(matchedAthlete.trainingLoadDelta)}% (${matchedAthlete.trainingLoad} AU)`,
        readinessDelta: `${matchedAthlete.readinessDelta >= 0 ? '↑' : '↓'} ${Math.abs(matchedAthlete.readinessDelta)}% (${matchedAthlete.readiness})`,
        sleepDelta: `${matchedAthlete.sleepDelta >= 0 ? '↑' : '↓'} ${Math.abs(matchedAthlete.sleepDelta)}h (${matchedAthlete.sleepHours}h)`,
        fatigueDelta: `${matchedAthlete.fatigueDelta >= 0 ? '↑' : '↓'} ${Math.abs(matchedAthlete.fatigueDelta)} (${matchedAthlete.fatigue}/10)`,
      },
      explanation: isAttention 
        ? `${matchedAthlete.name} is experiencing elevated physiological fatigue due to high workload demands compounding with insufficient rest.`
        : isMonitor
        ? `${matchedAthlete.name} shows warning signals in workload accumulation or sleep consistency that require microcycle adjustment.`
        : `${matchedAthlete.name} exhibits balanced neuromuscular readiness with steady recovery kinetics.`,
      suggestedReview: isAttention || isMonitor
        ? [
            `Cap high-velocity sprint volume in next training block`,
            `Conduct localized physio assessment on reported soreness`,
            `Review sleep hygiene and post-session nutrition timing`,
            `Monitor tomorrow morning's check-in score before match selection`,
          ]
        : [
            `Maintain planned progression through matchday minus 1`,
            `Continue monitored aerobic maintenance`,
            `Review standard match readiness targets`,
          ],
      actionLink: {
        label: `View ${matchedAthlete.id} Profile`,
        route: `/athletes/${matchedAthlete.id}`,
      },
    };
  }

  if (q.includes('sleep') || q.includes('rest') || q.includes('recovery')) {
    return {
      sender: 'ai',
      text: 'Squad sleep metrics show an average of 7.3 hours across the squad, but two athletes (ATH007 at 5.8h and ATH009 at 6.1h) are well below the target 8.0-hour recovery window.',
      evidence: {
        trainingLoadDelta: 'Squad Avg: 71 AU',
        readinessDelta: 'Recovery Impact: -8.4%',
        sleepDelta: 'Deficit: 2 athletes < 6.5h',
        fatigueDelta: 'Perceived Fatigue: 5.8 avg',
      },
      explanation: 'Sleep deprivation of more than 1.0 hour below individual baseline directly correlates with a 15-20% reduction in muscle glycogen resynthesis and elevated cortisol.',
      suggestedReview: [
        'Recommend circadian sleep protocol for travel-affected athletes',
        'Avoid late-evening high caffeine pre-workout intake',
        'Incorporate 20-minute daytime recovery naps between double sessions',
      ],
      actionLink: {
        label: 'View Squad Table',
        route: '/dashboard',
      },
    };
  }

  // General intelligence answer
  return {
    sender: 'ai',
    text: `Performance engine evaluation of "${userQuery}": Cross-referencing current squad biometric telemetry, 7-day ACWR workload ratios, and morning wellness check-ins.`,
    evidence: {
      trainingLoadDelta: 'Squad Load: 71.3 AU avg',
      readinessDelta: 'Readiness: 78.2 avg',
      sleepDelta: 'Sleep: 7.3h avg',
      fatigueDelta: 'Attention: 2 / Monitor: 2',
    },
    explanation: 'Overall squad capacity remains resilient with 8 of 12 athletes in Stable status. Key focus areas remain isolated to workload mitigation for forward and fullback positions.',
    suggestedReview: [
      'Prioritize deload protocols for ATH001 and ATH009',
      'Maintain standard tactical scrimmage intensity for core squad',
      'Verify morning wellness completion for remaining squad members',
    ],
    actionLink: {
      label: 'Explore Coach Dashboard',
      route: '/dashboard',
    },
  };
};
