import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Send,
  Mic,
  Database,
  ArrowRight,
  TrendingDown,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  HelpCircle,
  Layers,
  Activity,
  Bot,
  User,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import { Athlete, AIConversationMessage } from '../../types';
import { PREDEFINED_PROMPTS, generateDynamicAIResponse } from '../../data/aiKnowledge';

interface AICoachViewProps {
  athletes: Athlete[];
  initialQuery?: string;
  onNavigate: (route: string) => void;
  onSelectAthlete: (athleteId: string) => void;
}

export const AICoachView: React.FC<AICoachViewProps> = ({
  athletes,
  initialQuery,
  onNavigate,
  onSelectAthlete,
}) => {
  const [messages, setMessages] = useState<AIConversationMessage[]>([
    {
      id: 'initial_ai',
      sender: 'ai',
      text: 'ATHLETEOS AI Performance Intelligence workspace active. Biometric telemetry, match loads, and recovery signals across your 12 squad members are ingested and modeled.',
      timestamp: '07:45 AM',
      explanation: 'Currently tracking 2 Attention flags (ATH001, ATH009) and 2 Monitor flags (ATH004, ATH007). Select a pre-computed hypothesis card below or enter a custom sports performance query.',
      suggestedReview: [
        'Run morning readiness triage',
        'Verify high-speed decel ceilings for wingers',
      ],
    },
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // If navigated with an initial query from another screen
  useEffect(() => {
    if (initialQuery) {
      handleAskQuestion(initialQuery);
    }
  }, [initialQuery]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isProcessing]);

  const handleAskQuestion = (question: string) => {
    if (!question.trim() || isProcessing) return;

    const userMsg: AIConversationMessage = {
      id: `usr_${Date.now()}`,
      sender: 'coach',
      text: question,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setIsProcessing(true);

    // Simulate AI synthesis latency with natural settling
    setTimeout(() => {
      // Find matching predefined prompt or generate dynamic answer
      const matchedPredefined = PREDEFINED_PROMPTS.find(
        p => p.query.toLowerCase() === question.toLowerCase() || p.label.toLowerCase() === question.toLowerCase()
      );

      let responsePayload;
      if (matchedPredefined) {
        responsePayload = matchedPredefined.response;
      } else {
        responsePayload = generateDynamicAIResponse(question, athletes);
      }

      const aiMsg: AIConversationMessage = {
        id: `ai_${Date.now()}`,
        ...responsePayload,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsProcessing(false);
    }, 450);
  };

  const handleClearHistory = () => {
    setMessages([
      {
        id: `cleared_${Date.now()}`,
        sender: 'ai',
        text: 'Session reset. Telemetry baseline ready. What performance aspect would you like to investigate?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <div className="max-w-6xl mx-auto pb-16 space-y-8">
      {/* 1. HERO SECTION */}
      <div className="relative rounded-2xl bg-[#0D1422] border border-[#7167FF]/30 p-6 sm:p-10 overflow-hidden shadow-xl">
        {/* Subtle Ambient Background Gradient */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#7167FF]/15 via-[#42D9FF]/10 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-[#7167FF]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#070B14] border border-[#7167FF]/40 text-xs font-mono text-[#42D9FF] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#7167FF] animate-pulse" />
            <span>PERFORMANCE INTELLIGENCE ENGINE</span>
          </div>

          <div className="space-y-1 pt-1">
            <div className="text-xs font-mono tracking-widest text-[#8D99AB] uppercase">
              ATHLETE<span className="text-[#42D9FF]">OS</span> AI
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#F4F7FB]">
              Ask what's happening across your team.
            </h1>
          </div>

          <p className="text-base sm:text-lg text-[#8D99AB] leading-relaxed pt-1">
            "Turn complex performance signals into clear coaching insight."
          </p>
        </div>

        {/* Status ticker pills */}
        <div className="mt-8 pt-6 border-t border-[#182337] flex flex-wrap items-center gap-4 text-xs font-mono text-[#8D99AB]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#27D69A]" />
            <span>12 Athletes Synced</span>
          </div>
          <span className="text-[#5D697B]">·</span>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#42D9FF]" />
            <span>ACWR Algorithmic Modeling Active</span>
          </div>
          <span className="text-[#5D697B]">·</span>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF5C67]" />
            <span>2 Acute Attention Flags</span>
          </div>
        </div>
      </div>

      {/* 2. INTERACTIVE QUESTION SUGGESTION CARDS */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-mono uppercase tracking-wider text-[#8D99AB] font-semibold">
            Suggested Coaching Queries
          </h3>
          <span className="text-xs text-[#5D697B]">Click to test synthetic analysis</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {PREDEFINED_PROMPTS.map(item => (
            <button
              key={item.id}
              onClick={() => handleAskQuestion(item.query)}
              className="p-3.5 rounded-xl bg-[#0D1422] hover:bg-[#121B2B] border border-[#182337] hover:border-[#7167FF]/50 text-left transition-all group flex items-start justify-between gap-3 shadow-xs"
            >
              <div className="space-y-1">
                <span className="text-xs font-semibold text-[#F4F7FB] group-hover:text-[#42D9FF] transition-colors block">
                  {item.label}
                </span>
                <span className="text-[11px] text-[#5D697B] line-clamp-1">
                  Cross-examine load vs readiness telemetry
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#5D697B] group-hover:text-[#42D9FF] group-hover:translate-x-0.5 transition-all shrink-0 mt-0.5" />
            </button>
          ))}
        </div>
      </div>

      {/* 3. AI CONVERSATION STREAM */}
      <div className="bg-[#0D1422] border border-[#182337] rounded-2xl shadow-xl overflow-hidden flex flex-col">
        {/* Conversation Header */}
        <div className="px-5 py-3.5 bg-[#121B2B] border-b border-[#182337] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-2 h-2 rounded-full bg-[#27D69A] animate-pulse" />
            <span className="text-xs font-mono font-medium text-[#F4F7FB]">
              Intelligence Dialogue Stream
            </span>
          </div>

          <button
            onClick={handleClearHistory}
            className="flex items-center gap-1.5 text-xs text-[#8D99AB] hover:text-[#F4F7FB] transition-colors py-1 px-2 rounded hover:bg-[#182337]"
            title="Reset conversation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>

        {/* Message Thread */}
        <div className="p-4 sm:p-6 space-y-6 max-h-[550px] overflow-y-auto">
          {messages.map(message => {
            const isCoach = message.sender === 'coach';

            if (isCoach) {
              return (
                <div key={message.id} className="flex justify-end">
                  <div className="max-w-2xl bg-[#182337] border border-[#25354e] rounded-2xl rounded-tr-sm p-4 space-y-1 shadow-sm">
                    <div className="flex items-center justify-between gap-3 text-[11px] font-mono text-[#8D99AB]">
                      <span className="text-[#42D9FF] font-semibold flex items-center gap-1">
                        <User className="w-3 h-3" /> Coach
                      </span>
                      <span>{message.timestamp}</span>
                    </div>
                    <p className="text-sm text-[#F4F7FB] font-medium leading-relaxed">
                      {message.text}
                    </p>
                  </div>
                </div>
              );
            }

            // AI Response (Structured Intelligence Card)
            return (
              <div key={message.id} className="flex justify-start">
                <div className="w-full max-w-3xl bg-[#121B2B] border border-[#7167FF]/30 rounded-2xl rounded-tl-sm p-5 sm:p-6 space-y-5 shadow-lg relative overflow-hidden">
                  {/* Subtle top glowing line */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#7167FF] via-[#42D9FF] to-transparent" />

                  {/* Message Title Row */}
                  <div className="flex items-center justify-between text-xs font-mono pb-3 border-b border-[#182337]">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-[#7167FF] to-[#42D9FF] p-[1px] flex items-center justify-center">
                        <div className="w-full h-full bg-[#070B14] rounded-[5px] flex items-center justify-center">
                          <Sparkles className="w-3.5 h-3.5 text-[#42D9FF]" />
                        </div>
                      </div>
                      <span className="font-bold text-[#F4F7FB]">ATHLETEOS AI</span>
                      <span className="text-[10px] text-[#42D9FF] px-1.5 py-0.2 bg-[#42D9FF]/10 rounded border border-[#42D9FF]/20">
                        SYNTHESIS
                      </span>
                    </div>
                    <span className="text-[#5D697B]">{message.timestamp}</span>
                  </div>

                  {/* Primary Narrative Text */}
                  <p className="text-sm sm:text-base text-[#F4F7FB] leading-relaxed">
                    {message.text}
                  </p>

                  {/* EVIDENCE SECTION */}
                  {message.evidence && (
                    <div className="space-y-2 pt-1">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#42D9FF] font-semibold flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5" />
                        <span>Evidence Matrix</span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {/* Training Load Delta */}
                        <div className="p-3 bg-[#070B14] border border-[#182337] rounded-lg">
                          <span className="text-[10px] font-mono text-[#5D697B] uppercase block">
                            Training Load
                          </span>
                          <span className="text-sm font-bold font-mono text-[#42D9FF] mt-0.5 block truncate">
                            {message.evidence.trainingLoadDelta}
                          </span>
                        </div>

                        {/* Readiness Delta */}
                        <div className="p-3 bg-[#070B14] border border-[#182337] rounded-lg">
                          <span className="text-[10px] font-mono text-[#5D697B] uppercase block">
                            Readiness
                          </span>
                          <span className="text-sm font-bold font-mono text-[#FF5C67] mt-0.5 block truncate">
                            {message.evidence.readinessDelta}
                          </span>
                        </div>

                        {/* Sleep Delta */}
                        <div className="p-3 bg-[#070B14] border border-[#182337] rounded-lg">
                          <span className="text-[10px] font-mono text-[#5D697B] uppercase block">
                            Sleep
                          </span>
                          <span className="text-sm font-bold font-mono text-[#27D69A] mt-0.5 block truncate">
                            {message.evidence.sleepDelta}
                          </span>
                        </div>

                        {/* Fatigue Delta */}
                        <div className="p-3 bg-[#070B14] border border-[#182337] rounded-lg">
                          <span className="text-[10px] font-mono text-[#5D697B] uppercase block">
                            Fatigue
                          </span>
                          <span className="text-sm font-bold font-mono text-[#F4B740] mt-0.5 block truncate">
                            {message.evidence.fatigueDelta}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* EXPLANATION */}
                  {message.explanation && (
                    <div className="p-3.5 bg-[#070B14] border border-[#182337] rounded-xl space-y-1">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#8D99AB] font-semibold flex items-center gap-1.5">
                        <HelpCircle className="w-3.5 h-3.5 text-[#7167FF]" />
                        <span>Sports Science Explanation</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#F4F7FB] leading-relaxed">
                        "{message.explanation}"
                      </p>
                    </div>
                  )}

                  {/* SUGGESTED REVIEW */}
                  {message.suggestedReview && message.suggestedReview.length > 0 && (
                    <div className="space-y-2 pt-1">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#27D69A] font-semibold flex items-center gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>Suggested Review</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {message.suggestedReview.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 p-2.5 bg-[#070B14] border border-[#182337] rounded-lg text-xs text-[#F4F7FB]"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#27D69A] shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action Link Button */}
                  {message.actionLink && (
                    <div className="pt-2 flex justify-end">
                      <button
                        onClick={() => {
                          if (message.actionLink?.route.startsWith('/athletes/')) {
                            const athleteId = message.actionLink.route.split('/').pop();
                            if (athleteId) onSelectAthlete(athleteId);
                          }
                          onNavigate(message.actionLink?.route || '/dashboard');
                        }}
                        className="px-3.5 py-1.5 bg-[#182337] hover:bg-[#25354e] border border-[#7167FF]/40 text-xs font-semibold text-[#42D9FF] rounded-lg transition-colors flex items-center gap-1.5"
                      >
                        <span>{message.actionLink.label}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Processing / Synthesizing Indicator */}
          {isProcessing && (
            <div className="flex justify-start">
              <div className="bg-[#121B2B] border border-[#7167FF]/30 rounded-2xl p-4 flex items-center gap-3 text-xs font-mono text-[#8D99AB]">
                <div className="w-2 h-2 rounded-full bg-[#42D9FF] animate-ping" />
                <span>ATHLETEOS AI is correlating workload curves and biometric telemetry...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* 4. AI INPUT BAR */}
        <div className="p-4 sm:p-5 bg-[#070B14] border-t border-[#182337]">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleAskQuestion(inputQuery);
            }}
            className="relative flex items-center bg-[#0D1422] border border-[#182337] focus-within:border-[#7167FF] rounded-xl transition-all shadow-inner"
          >
            {/* Input icons (Data icon & Voice simulation) */}
            <div className="flex items-center gap-1 pl-3 text-[#5D697B]">
              <button
                type="button"
                title="Cross-reference telemetry datasets"
                onClick={() => handleAskQuestion('Compare training load and readiness across the squad.')}
                className="p-1.5 hover:text-[#42D9FF] rounded transition-colors"
              >
                <Database className="w-4 h-4" />
              </button>
              <button
                type="button"
                title="Voice input simulation"
                onClick={() => {
                  setInputQuery('Why is ATH001 declining?');
                }}
                className="p-1.5 hover:text-[#7167FF] rounded transition-colors"
              >
                <Mic className="w-4 h-4" />
              </button>
            </div>

            {/* Main Text Input */}
            <input
              type="text"
              value={inputQuery}
              onChange={e => setInputQuery(e.target.value)}
              placeholder="Ask ATHLETEOS AI... (e.g. Why is ATH001 declining? or Who needs rest?)"
              className="w-full bg-transparent px-3 py-3.5 text-sm text-[#F4F7FB] placeholder-[#5D697B] focus:outline-none"
            />

            {/* Send Button */}
            <div className="pr-2">
              <button
                type="submit"
                disabled={!inputQuery.trim() || isProcessing}
                className={`p-2 rounded-lg transition-all ${
                  inputQuery.trim() && !isProcessing
                    ? 'bg-gradient-to-r from-[#7167FF] to-[#42D9FF] text-white shadow-md hover:opacity-90 cursor-pointer'
                    : 'bg-[#182337] text-[#5D697B] cursor-not-allowed'
                }`}
                aria-label="Send query"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>

          <div className="flex items-center justify-between text-[11px] font-mono text-[#5D697B] mt-2 px-1">
            <span>Powered by ATHLETEOS Performance Intelligence Engine</span>
            <span>Local Frontend Simulation · No external API</span>
          </div>
        </div>
      </div>
    </div>
  );
};
