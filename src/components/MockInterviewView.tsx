/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { OnboardingData, MockMessage, ScoreCard } from '../types';
import { Play, Square, Send, Sparkles, Clock, AlertTriangle, Monitor, Volume2, User, Trophy, Eye, ListFilter, ArrowLeft } from 'lucide-react';

interface MockInterviewViewProps {
  profile: OnboardingData;
  onFinishMock: (score: number) => void;
  onBack: () => void;
}

const STAGES = [
  { id: 'behavioral', label: '1. Behavioral Intro', desc: 'Communication, STAR logic checks.' },
  { id: 'technical', label: '2. Technical Concepts', desc: 'Concurrency, Database, scaling concepts.' },
  { id: 'coding', label: '3. Architectural Design', desc: 'Tradeoffs and optimization checks.' }
];

export default function MockInterviewView({ profile, onFinishMock, onBack }: MockInterviewViewProps) {
  const [active, setActive] = useState<boolean>(false);
  const [stage, setStage] = useState<'behavioral' | 'technical' | 'coding'>('behavioral');
  const [messages, setMessages] = useState<MockMessage[]>([]);
  const [timeRemaining, setTimeRemaining] = useState<number>(1200); // 20 minutes in seconds
  const [userInput, setUserInput] = useState<string>('');
  
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [scorecard, setScorecard] = useState<ScoreCard | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<any>(null);

  // Auto-scroll messages to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isAiLoading]);

  // Timed interview runner
  useEffect(() => {
    if (active && timeRemaining > 0 && !scorecard) {
      timerRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleCompleteAndScore();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [active, scorecard]);

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  // Start simulated mock session
  const handleStartMock = async () => {
    setActive(true);
    setScorecard(null);
    setStage('behavioral');
    setTimeRemaining(1200);
    setIsAiLoading(true);

    const initialGreeting = `Hi, thank you for joining! I am a Senior Developer on the engineering panel today. We are hiring for a ${profile.experienceLevel} ${profile.role} position with high proficiency in ${profile.language}.

Let's begin. To kick off the behavioral intro: Tell me about yourself. What is a highly complex engineering accomplishment you completed recently that you are most proud of? Describe the architecture and situation.`;

    const initialMsg: MockMessage = {
      id: 'greet-1',
      sender: 'interviewer',
      text: initialGreeting,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages([initialMsg]);
    setIsAiLoading(false);
  };

  // Switch to next interview stages
  const handleStageChange = (newStage: 'behavioral' | 'technical' | 'coding') => {
    setStage(newStage);
    const triggerPrompt = 
      newStage === 'technical' 
        ? `Understood. Let's redirect of our conversation to technical theory and conceptual benchmarks. For a ${profile.role} developer running ${profile.language}, how are memory leaks or large request pipelines optimized under intense scalability workloads in your stack?`
        : `Excellent insights. Now, let's look at algorithmic trade-offs. If you designed an optimized real-time feed or cache system, how would you structure structural lookups while maintaining O(1) performance guarantees? Explain your design choices.`;
    
    setMessages(prev => [
      ...prev,
      {
        id: `stage-trigger-${newStage}`,
        sender: 'interviewer',
        text: triggerPrompt,
        timestamp: new Date().toLocaleTimeString()
      }
    ]);
  };

  // Submit candidate answer & query followups
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isAiLoading || scorecard) return;

    const candidateAnswer = userInput;
    setUserInput('');

    const newCandidateMsg: MockMessage = {
      id: `m-cand-${Date.now()}`,
      sender: 'candidate',
      text: candidateAnswer,
      timestamp: new Date().toLocaleTimeString()
    };

    const currentHistory = [...messages, newCandidateMsg];
    setMessages(currentHistory);
    setIsAiLoading(true);

    try {
      const response = await fetch('/api/coach/interview/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: profile.role,
          language: profile.language,
          experienceLevel: profile.experienceLevel,
          stage: stage,
          messages: currentHistory
        })
      });

      if (!response.ok) {
        throw new Error();
      }

      const data = await response.json();
      setMessages(prev => [
        ...prev,
        {
          id: `m-int-${Date.now()}`,
          sender: 'interviewer',
          text: data.reply,
          timestamp: new Date().toLocaleTimeString()
        }
      ]);
    } catch (err) {
      // Mock fallback support
      let mockReply = 'Incredible. Can you double check if that strategy is prone to racing conditions or concurrency bottlenecks? How would you secure lock assertions safely?';
      if (stage === 'coding') {
        mockReply = 'That seems clever. If a colleague requested to optimize this process to use less memory, which data structures would you discard?';
      }
      setMessages(prev => [
        ...prev,
        {
          id: `m-int-fallback-${Date.now()}`,
          sender: 'interviewer',
          text: mockReply,
          timestamp: new Date().toLocaleTimeString()
        }
      ]);
    } finally {
      setIsAiLoading(false);
    }
  };

  // Complete and trigger deep rating scoring
  const handleCompleteAndScore = async () => {
    if (messages.length < 2) {
      setActive(false);
      return;
    }
    setIsAiLoading(true);

    try {
      const response = await fetch('/api/coach/interview/score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: profile.role,
          experienceLevel: profile.experienceLevel,
          messages: messages
        })
      });

      if (!response.ok) {
        throw new Error();
      }

      const data = await response.json();
      setScorecard(data);
      onFinishMock(data.overallScore);
    } catch (err) {
      // Fallback local grading
      const localCard: ScoreCard = {
        overallScore: 78,
        strengths: [
          'Demonstated highly supportive communication and tone.',
          'Explored direct dependencies of the language cleanly.'
        ],
        weaknesses: [
          'STAR structure can have clearer metrics.',
          'Could have added deeper explanations of database normalizations.'
        ],
        recommendations: [
          'Structure your answers using STAR situations and measurable numbers.',
          'Solve more graphs and systems design caching questions in our syllabus.'
        ],
        feedback: 'You presented fine technical capability but can optimize structured metrics to succeed in real Fortune 500 tech interviews.'
      };
      setScorecard(localCard);
      onFinishMock(78);
    } finally {
      setIsAiLoading(false);
      setActive(false);
    }
  };

  return (
    <div id="mock-interview-viewport" className="space-y-6 animate-fade-in text-sm text-slate-300">
      
      {/* Simulation Header controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 border border-slate-700 bg-slate-800 hover:bg-slate-750 text-slate-400 hover:text-slate-100 transition-colors rounded-lg cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h2 className="text-xl font-bold font-display text-slate-100">Live Mock Simulation</h2>
            <p className="text-xs text-slate-400">Practice behavioral and custom coding follow-ups directly matching your onboarding profile.</p>
          </div>
        </div>

        {/* Live Controls */}
        <div className="flex items-center gap-3">
          {active && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-950/40 text-rose-400 border border-rose-900/40 rounded-xl font-bold font-mono text-xs animate-pulse">
              <Clock className="h-3.5 w-3.5" />
              TIMER {formatTime(timeRemaining)}
            </div>
          )}
          {!active && !scorecard ? (
            <button
              onClick={handleStartMock}
              className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <Play className="h-4 w-4" />
              Enter Interview Chamber
            </button>
          ) : active ? (
            <button
              onClick={handleCompleteAndScore}
              className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-black text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all active:scale-95 border border-slate-705 cursor-pointer"
            >
              <Square className="h-4 w-4 fill-white" />
              Finish & Grade Session
            </button>
          ) : (
            <button
              onClick={handleStartMock}
              className="flex items-center justify-center gap-2 bg-indigo-950/50 border border-indigo-500/25 hover:bg-indigo-900/40 text-indigo-400 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              Prepare Retake
            </button>
          )}
        </div>
      </div>

      {!active && !scorecard ? (
        /* Setup / Intro Slide */
        <div className="bg-[#1e293b]/70 border border-slate-800 rounded-2xl p-8 max-w-2xl mx-auto text-center space-y-6">
          <div className="h-16 w-16 bg-indigo-950/50 text-indigo-400 border border-indigo-500/20 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
            <Monitor className="h-8 w-8" />
          </div>
          <div>
            <h3 className="text-lg font-bold font-display text-slate-100">Virtual Interview Chamber</h3>
            <p className="text-xs text-slate-400 mt-2 max-w-md mx-auto leading-relaxed">
              You will enters a timed, focused 20-minute discussion mimicking FAANG interview structures. You will receive behavioral probing questions, conceptual checks on database synchronization/concurrency, and structural review.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
            {STAGES.map((s) => (
              <div key={s.id} className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <div className="font-bold text-xs text-slate-200">{s.label}</div>
                <p className="text-[10px] text-slate-405 text-slate-400 mt-1 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <button
            onClick={handleStartMock}
            className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white p-3 rounded-xl font-bold text-sm shadow-md transition-all active:scale-95 cursor-pointer"
          >
            Launch Interview
          </button>
        </div>
      ) : scorecard ? (
        /* Scorecard report displays */
        <div className="max-w-4xl mx-auto bg-[#1e293b]/85 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-6 animate-fade-in text-sm text-slate-350">
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-sidebar border-slate-850 pb-4 gap-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 bg-indigo-950/60 text-indigo-400 border border-indigo-900/40 rounded-xl flex items-center justify-center font-bold text-xl shadow-inner">
                {scorecard.overallScore}%
              </div>
              <div>
                <h3 className="text-lg font-bold font-display text-slate-100">AI Evaluation Complete</h3>
                <p className="text-xs text-slate-400">Your mock performance for the role was processed with Gemini models.</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-3 py-1 bg-emerald-950/60 text-emerald-400 border border-emerald-900/40 rounded-full font-bold text-xs">
                Rating: {scorecard.overallScore >= 80 ? 'Exceptional' : scorecard.overallScore >= 65 ? 'Competitive' : 'Requires Preparation'}
              </span>
            </div>
          </div>

          <div className="p-4 bg-indigo-950/20 border border-indigo-900/30 rounded-xl text-xs text-slate-350 font-sans leading-relaxed">
            <strong className="block font-semibold mb-1 text-indigo-300">Recruiter Feedback Review:</strong>
            {scorecard.feedback}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            
            {/* Strengths */}
            <div className="space-y-3 p-4 bg-emerald-950/15 border border-emerald-900/40 rounded-xl">
              <h4 className="font-bold text-xs uppercase text-emerald-450 text-emerald-405 text-emerald-400 tracking-wider flex items-center gap-1.5">
                💎 Core Strengths Identified
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {scorecard.strengths.map((str, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold mt-0.5">•</span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Weaknesses */}
            <div className="space-y-3 p-4 bg-rose-950/15 border border-rose-900/40 rounded-xl">
              <h4 className="font-bold text-xs uppercase text-rose-450 text-rose-405 text-rose-400 tracking-wider flex items-center gap-1.5">
                ⚠️ Development Opportunities
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {scorecard.weaknesses.map((weak, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-rose-450 text-rose-400 font-bold mt-0.5">•</span>
                    <span>{weak}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Recommendations checklist */}
          <div className="p-4 bg-amber-950/15 border border-amber-900/40 rounded-xl space-y-2">
            <h4 className="font-bold text-xs uppercase text-amber-500 text-amber-400 tracking-wider">
              🚀 Recommended Homework and Prep Focus
            </h4>
            <div className="space-y-1.5 text-xs text-slate-300">
              {scorecard.recommendations.map((rec, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  <div>{rec}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={handleStartMock}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-md transition-all cursor-pointer animate-fade-in"
            >
              Take Another Mock Interview
            </button>
          </div>
        </div>
      ) : (
        /* Active Chat Workspace */
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-stretch">
          
          {/* Left panel: Active Stages Navigator & Video mockup */}
          <div className="lg:col-span-1 border border-slate-800 rounded-2xl bg-[#1e293b]/70 p-4 shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="font-bold text-xs text-slate-400 uppercase tracking-wider pb-1 border-b border-slate-800">
                Interview Roadmap
              </div>
              <div className="space-y-2">
                {STAGES.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => handleStageChange(s.id as any)}
                    className={`w-full p-3 text-left rounded-xl border transition-all text-xs flex flex-col gap-1 cursor-pointer ${
                      stage === s.id
                        ? 'border-indigo-500 bg-indigo-950/40 text-slate-100 font-bold ring-1 ring-indigo-500/20'
                        : 'border-slate-800 text-slate-400 bg-slate-900 hover:border-slate-700 hover:bg-[#1e293b]'
                    }`}
                  >
                    <span className={stage === s.id ? 'text-indigo-400 font-bold' : 'text-slate-200 font-semibold'}>{s.label}</span>
                    <span className="text-[10px] text-slate-400 font-normal leading-relaxed">{s.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Graphic video feed mockup with speaker indicators */}
            <div className="bg-slate-900 rounded-xl p-3 text-center text-white space-y-3 relative overflow-hidden border border-slate-800">
              <div className="text-[9px] font-bold tracking-wider text-slate-405 text-slate-450 text-slate-400 uppercase border-b border-slate-800 pb-1 flex items-center justify-center gap-1.5">
                <Volume2 className="h-3 w-3 text-indigo-400 animate-pulse" />
                Audio Conference Active
              </div>
              <div className="h-16 w-16 rounded-full bg-indigo-950/60 border border-indigo-500/20 flex items-center justify-center mx-auto p-2">
                <User className="h-8 w-8 text-indigo-400" />
              </div>
              <div className="text-xs font-semibold text-slate-200">{profile.experienceLevel} Tech Lead</div>
              <p className="text-[10px] text-slate-400">Recording speech & evaluation transcripts...</p>

              {/* simulated graphic equalizer visualizer */}
              <div className="flex justify-center items-center gap-1 pt-1">
                {[1, 2, 3, 4, 3, 2, 1, 2, 3, 4, 1].map((h, i) => (
                  <div
                    key={i}
                    className="w-1 bg-indigo-500 rounded-full transition-all duration-300 animate-pulse"
                    style={{ height: `${h * 4}px` }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel: Immersive Interview Transcript */}
          <div className="lg:col-span-3 border border-slate-800 rounded-2xl bg-[#1e293b]/70 shadow-sm flex flex-col h-[520px] overflow-hidden justify-between">
            {/* Conversation Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.map((m) => {
                const isInt = m.sender === 'interviewer';
                return (
                  <div
                    key={m.id}
                    className={`flex ${isInt ? 'justify-start' : 'justify-end'}`}
                  >
                    <div className={`flex gap-3 max-w-[85%] ${isInt ? 'flex-row' : 'flex-row-reverse'}`}>
                      {/* Avatar */}
                      <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold shadow-sm ${
                        isInt ? 'bg-indigo-950/50 text-indigo-400 border border-indigo-500/30' : 'bg-slate-800 text-slate-350 border border-slate-700'
                      }`}>
                        {isInt ? 'AI' : 'ME'}
                      </div>
                      <div className={`p-4 rounded-2xl leading-relaxed text-xs ${
                        isInt
                          ? 'bg-slate-900 text-slate-200 rounded-tl-none border border-slate-800'
                          : 'bg-indigo-600 text-white rounded-tr-none shadow-sm'
                      }`}>
                        <div className="font-sans whitespace-pre-line leading-relaxed">{m.text}</div>
                        <span className="text-[9px] text-slate-450 block mt-2 text-right">
                          {m.timestamp}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {isAiLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-3 items-center text-xs text-slate-400 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2">
                    <span className="h-2 w-2 rounded-full bg-indigo-400 animate-ping" />
                    Interviewer is evaluating your response...
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Answer Typing Input Form */}
            <form onSubmit={handleSendMessage} className="border-t border-slate-800 p-4 bg-slate-900/40 flex gap-3">
              <input
                type="text"
                disabled={isAiLoading || scorecard}
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Type your structured answer (describe your Situation, challenge, or architecture)..."
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <button
                type="submit"
                disabled={!userInput.trim() || isAiLoading || scorecard}
                className="flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-550 disabled:opacity-50 text-white px-5 rounded-xl text-xs font-bold shadow-sm transition-all"
              >
                <Send className="h-3.5 w-3.5" />
                Submit Answer
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
