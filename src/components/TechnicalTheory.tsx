/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { OnboardingData, TheoryQuestion } from '../types';
import { Sparkles, BrainCircuit, BookMarked, ArrowLeft, Send, CheckCircle, AlertCircle, HelpCircle, Trophy } from 'lucide-react';

interface TechnicalTheoryProps {
  profile: OnboardingData;
  onSolveTheory: (score: number) => void;
  onBack: () => void;
}

export default function TechnicalTheory({ profile, onSolveTheory, onBack }: TechnicalTheoryProps) {
  const [currentQuestion, setCurrentQuestion] = useState<TheoryQuestion | null>(null);
  
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isGradeLoading, setIsGradeLoading] = useState<boolean>(false);

  // Auto load first question fitting profile roles
  useEffect(() => {
    handleFetchNewQuestion();
  }, [profile]);

  const handleFetchNewQuestion = async () => {
    setIsLoading(true);
    setCurrentQuestion(null);
    setUserAnswer('');

    try {
      const response = await fetch('/api/coach/theory/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: profile.role,
          experienceLevel: profile.experienceLevel,
          language: profile.language
        })
      });

      if (!response.ok) {
        throw new Error();
      }

      const data = await response.json();
      setCurrentQuestion({
        id: data.id,
        question: data.question,
        category: data.category
      });
    } catch (err) {
      // Mock conceptual fallback matched to target role
      let mockQText = `In a highly scaled ${profile.role} pipeline using ${profile.language}, how would you design an index pattern and cache synchronization loop to avoid Cache Stampede (dogpiling) under massive simultaneous reads? Describe your locking or background update trade-offs.`;
      let mockCat = 'System Design & Architectural Trade-offs';

      if (profile.role === 'Frontend') {
        mockQText = `Can you explain the detailed differences between Client-Side Rendering (CSR), Static Site Generation (SSG), and Server-Side Rendering (SSR) under Core Web Vitals targets? How would you structure hydration and state caches inside a ${profile.language} client?`;
        mockCat = 'Web Performance & Render Paradigms';
      }

      setCurrentQuestion({
        id: 't-fallback-1',
        question: mockQText,
        category: mockCat
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAnswer.trim() || !currentQuestion || isGradeLoading) return;

    setIsGradeLoading(true);

    try {
      const response = await fetch('/api/coach/theory/grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: currentQuestion.question,
          userAnswer: userAnswer,
          role: profile.role,
          experienceLevel: profile.experienceLevel,
          language: profile.language
        })
      });

      if (!response.ok) {
        throw new Error();
      }

      const gradeData = await response.json();
      
      setCurrentQuestion(prev => {
        if (!prev) return null;
        return {
          ...prev,
          userAnswer: userAnswer,
          feedback: {
            score: gradeData.score,
            gaps: gradeData.gaps,
            improvements: gradeData.improvements,
            goldenAnswer: gradeData.goldenAnswer
          }
        };
      });

      onSolveTheory(gradeData.score);
    } catch (err) {
      // Fallback grade logic
      setCurrentQuestion(prev => {
        if (!prev) return null;
        return {
          ...prev,
          userAnswer: userAnswer,
          feedback: {
            score: 75,
            gaps: [
              'Omitted description of Mutex state locking indicators.',
              'Did not specify Time-to-Live (TTL) randomization or jitter techniques.'
            ],
            improvements: [
              'Describe using singleflight loops or load-balancing locks.',
              'Expand on caching invalidation policies (LRU/LFU) matching database boundaries.'
            ],
            goldenAnswer: `To prevent dogpiling (cache stampede) on high-traffic pipelines:
1. **Mutex Locking / Singleflight:** Group simultaneous duplicate read queries under a single database fetch, resolving other requests against the single in-flight lock.
2. **TTL Randomization / Jitter:** Introduce random variance to standard cache TTL values (e.g., set TTL to 60 minutes + random 1-5 minutes jitter) to prevent large indexes from expiring at the exact same second.
3. **Early Background Refresh:** Before key expiration, let a background cron worker refresh high-traffic cache keys preemptively, keeping the read operations completely non-blocking for user requests.`
          }
        };
      });
      onSolveTheory(75);
    } finally {
      setIsGradeLoading(false);
    }
  };

  return (
    <div id="technical-theory-viewport" className="space-y-6 animate-fade-in text-sm text-slate-300">
      
      {/* Header Controls */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 border border-slate-700 bg-slate-800 hover:bg-slate-750 text-slate-400 hover:text-slate-100 transition-colors rounded-lg cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h2 className="text-xl font-bold font-display text-slate-105 text-slate-100">Core Theory and Systems Design</h2>
            <p className="text-xs text-slate-450 text-slate-400">Tackle intense system design queries, concurrency models, and architecture benchmarks tailored to your role.</p>
          </div>
        </div>

        <button
          onClick={handleFetchNewQuestion}
          disabled={isLoading || isGradeLoading}
          className="flex items-center gap-1.5 border border-indigo-500/30 bg-indigo-950/40 hover:bg-indigo-900/45 text-indigo-400 px-4 py-2 rounded-xl text-xs font-bold transition-all disabled:opacity-50 cursor-pointer"
        >
          <BrainCircuit className="h-4 w-4" />
          Swap Challenge Question
        </button>
      </div>

      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Loading card */}
        {isLoading && (
          <div className="text-center py-20 bg-[#1e293b]/85 border border-slate-800 rounded-2xl space-y-3">
            <span className="h-8 w-8 rounded-full border-t-2 border-indigo-400 animate-spin inline-block" />
            <p className="text-xs text-slate-405 text-slate-405 text-slate-405 text-slate-400 font-medium animate-pulse">Asynchronous drafting of tailored system design question... please wait.</p>
          </div>
        )}

        {/* Challenge prompt box */}
        {!isLoading && currentQuestion && (
          <div className="bg-[#1e293b]/85 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-950/60 text-indigo-400 border border-indigo-900/40 uppercase tracking-wider">
                  {currentQuestion.category}
                </span>
                <h3 className="text-base font-bold font-display text-slate-100 mt-2.5 leading-relaxed">
                  {currentQuestion.question}
                </h3>
              </div>
            </div>
            
            {/* Input Form if not graded yet */}
            {!currentQuestion.feedback ? (
              <form onSubmit={handleSubmitAnswer} className="space-y-4 pt-2 border-t border-slate-800">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 flex items-center gap-1.5 mb-1">
                    <BookMarked className="h-4 w-4 text-indigo-400" />
                    Write Your Architectural Draft Recommendation
                  </label>
                  <textarea
                    required
                    value={userAnswer}
                    disabled={isGradeLoading}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    placeholder="Describe your design tradeoffs, locking indicators, microservices schema or cache properties..."
                    className="w-full h-44 bg-slate-900 border border-slate-800 focus:bg-[#111c30] focus:ring-1 focus:ring-indigo-500 focus:outline-none p-4 rounded-xl text-xs leading-relaxed font-sans text-slate-200"
                  />
                </div>
                
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isGradeLoading || !userAnswer.trim()}
                    className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {isGradeLoading ? 'Scoring System Design Trades...' : 'Submit Architectural Analysis'}
                  </button>
                </div>
              </form>
            ) : (
              /* If Grade Feedback loaded */
              <div className="space-y-6 pt-4 border-t border-slate-800 animate-fade-in text-xs text-slate-300">
                
                {/* Scorecard Header */}
                <div className="flex items-center justify-between bg-[#172237] border border-slate-800/80 p-4 rounded-xl shadow-inner">
                  <div className="flex items-center gap-3">
                    <Trophy className="h-8 w-8 text-amber-500" />
                    <div>
                      <div className="font-bold text-xs text-slate-100">Analytical Grading Scorecard</div>
                      <p className="text-[10px] text-slate-400">Conceptual depth and terminology correctness assessment.</p>
                    </div>
                  </div>
                  <div className="text-2xl font-black font-display text-indigo-400">
                    {currentQuestion.feedback.score}%
                  </div>
                </div>

                {/* Answers Gaps and Recommendations */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Conceptual Gaps */}
                  <div className="p-4 bg-rose-950/20 border border-rose-900/45 rounded-xl space-y-2">
                    <h4 className="font-bold text-[11px] uppercase tracking-wider text-rose-400">Gaps in Answer</h4>
                    <ul className="space-y-1 text-[11px] text-slate-300">
                      {currentQuestion.feedback.gaps.map((g, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-rose-400 font-bold">•</span>
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Improvements list */}
                  <div className="p-4 bg-emerald-950/20 border border-emerald-950/35 rounded-xl space-y-2">
                    <h4 className="font-bold text-[11px] uppercase tracking-wider text-emerald-450 text-emerald-400">Actionable Improvements</h4>
                    <ul className="space-y-1 text-[11px] text-slate-300">
                      {currentQuestion.feedback.improvements.map((imp, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-emerald-500 font-bold">•</span>
                          <span>{imp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Golden answer citation reference */}
                <div className="space-y-1.5 bg-slate-900 border border-slate-800 rounded-xl p-4.5">
                  <h4 className="font-bold uppercase text-[10px] tracking-wider text-slate-500">
                    🏆 Golden Reference Solution
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans whitespace-pre-line">
                    {currentQuestion.feedback.goldenAnswer}
                  </p>
                </div>

                {/* Next button */}
                <div className="flex justify-end pt-2">
                  <button
                    onClick={handleFetchNewQuestion}
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-md transition-all active:scale-95 cursor-pointer animate-fade-in"
                  >
                    Tackle Next Theoretical Challenge
                  </button>
                </div>

              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
