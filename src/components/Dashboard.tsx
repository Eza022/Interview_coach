/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { OnboardingData, SolvedProblem } from '../types';
import { BookOpen, Award, CheckSquare, BrainCircuit, Activity, ChevronRight, Settings, Star, AlertTriangle, Code2 } from 'lucide-react';

interface DashboardProps {
  profile: OnboardingData;
  solvedProblems: SolvedProblem[];
  avgMockScore: number | null;
  avgBehavioralScore: number | null;
  onNavigate: (mode: string) => void;
  onResetOnboarding: () => void;
}

export default function Dashboard({
  profile,
  solvedProblems,
  avgMockScore,
  avgBehavioralScore,
  onNavigate,
  onResetOnboarding
}: DashboardProps) {
  const solvedCount = solvedProblems.length;
  const targetCount = 30;
  const progressPercent = Math.min(Math.round((solvedCount / targetCount) * 100), 100);

  // Derive weak topics based on solved categories Vs categories untouched in our 30 problem list
  const solvedCategories = new Set(solvedProblems.map(p => p.status === 'solved' ? 'Solved' : 'Needs Work'));
  const solvedProblemIds = new Set(solvedProblems.map(p => p.challengeId));

  // Suggested prep activities based on profile selections
  const getRecommendation = () => {
    if (solvedCount === 0) {
      return {
        title: 'Kickstart with Algorithm Practice',
        desc: `Solve your first easy question in ${profile.language}. Two Sum is highly recommended for coding interviews.`,
        actionLabel: 'Solve Coding Challenges',
        targetTab: 'coding'
      };
    }
    if (!avgBehavioralScore) {
      return {
        title: 'Perfect Your behavioral STAR stories',
        desc: 'Review behavioral questions like "Describe a difficult project" and receive automated STAR criteria grading.',
        actionLabel: 'Practice Behavioral Questions',
        targetTab: 'behavioral'
      };
    }
    if (!avgMockScore) {
      return {
        title: 'Initiate a Live Mock Interview',
        desc: 'Simulate a realistic timed developer interview with follow-up probing questions from our simulated tech lead.',
        actionLabel: 'Launch Interactive Mock',
        targetTab: 'mock'
      };
    }
    return {
      title: 'Tackle System Design and Core Technical Q\'s',
      desc: 'Formulate core architectural answers to complex concurrency, scaling patterns, or web vitals depending on your stack.',
      actionLabel: 'Answer Theoretical Questions',
      targetTab: 'theory'
    };
  };

  const rec = getRecommendation();

  return (
    <div id="dashboard-viewport" className="space-y-8 animate-fade-in">
      {/* Target Status Banner */}
      <div className="bg-[#1e293b]/85 border border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-950/50 text-indigo-300 border border-indigo-800/40">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
            AI Coach Active
          </span>
          <h2 className="text-2xl font-bold font-display text-slate-100 mt-2">
            Targeting {profile.experienceLevel} {profile.role} role
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Rehearsing with <strong className="text-slate-200">{profile.language}</strong> as your primary stack. Algorithmic and theoretical scoring scales as you progress.
          </p>
        </div>
        <button
          onClick={onResetOnboarding}
          className="flex items-center gap-2 self-start md:self-center px-4 py-2 border border-slate-700 bg-[#0F172A] hover:bg-[#1a2333] text-slate-300 hover:text-slate-100 rounded-xl text-sm font-semibold transition-all shadow-sm"
        >
          <Settings className="h-4 w-4" />
          Edit Target Profile
        </button>
      </div>

      {/* Analytical Grid Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Problems Solved */}
        <div id="stat-problems" className="bg-[#1e293b]/85 p-5 rounded-2xl border border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-400">Practice Challenges</span>
            <div className="p-2 bg-indigo-950/60 text-indigo-400 border border-indigo-900/40 rounded-lg">
              <CheckSquare className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold font-display text-slate-50">{solvedCount}</span>
              <span className="text-sm text-slate-500">/ {targetCount} solved</span>
            </div>
            {/* Simple Progress Bar */}
            <div className="mt-3 w-full bg-slate-800 rounded-full h-2">
              <div
                className="bg-indigo-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="text-xs text-indigo-405 text-indigo-400 font-semibold mt-2">{progressPercent}% complete</div>
          </div>
        </div>

        {/* Card 2: Avg Mock Score */}
        <div id="stat-mocks" className="bg-[#1e293b]/85 p-5 rounded-2xl border border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-400">Avg Mock Score</span>
            <div className="p-2 bg-emerald-950/60 text-emerald-400 border border-emerald-900/40 rounded-lg">
              <BrainCircuit className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold font-display text-slate-50">
                {avgMockScore ? `${avgMockScore}%` : 'N/A'}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-4 leading-relaxed font-normal">
              {avgMockScore 
                ? `Based on mock sessions testing logic & design.` 
                : 'Complete interactive mocks to estimate rating.'}
            </p>
          </div>
        </div>

        {/* Card 3: Avg Behavioral STAR Score */}
        <div id="stat-behavioral" className="bg-[#1e293b]/85 p-5 rounded-2xl border border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-400">STAR Behavioral Rating</span>
            <div className="p-2 bg-amber-950/60 text-amber-400 border border-amber-900/40 rounded-lg">
              <Star className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold font-display text-slate-50">
                {avgBehavioralScore ? `${avgBehavioralScore}%` : 'N/A'}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-4 leading-relaxed">
              {avgBehavioralScore 
                ? 'High ratings represent structured Situation/Task/Action/Result answers.' 
                : 'Write details utilizing STAR methodology rules.'}
            </p>
          </div>
        </div>

        {/* Card 4: Next Milestone */}
        <div id="stat-milestones" className="bg-[#1e293b]/85 p-5 rounded-2xl border border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-400">Current Readiness</span>
            <div className="p-2 bg-purple-950/60 text-purple-400 border border-purple-900/40 rounded-lg">
              <Activity className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-950/60 text-purple-300 border border-purple-900/40">
              {solvedCount < 5 ? 'Learning Base' : solvedCount < 15 ? 'Ready-to-Test' : 'Highly Competitive'}
            </span>
            <p className="text-xs text-slate-400 mt-3 leading-relaxed">
              Target experience: {profile.experienceLevel}. Maintain a high average technical theory rating to clear HR algorithms.
            </p>
          </div>
        </div>
      </div>

      {/* Main Layout Area: Two Columns (Left Recommendation/Modules, Right Topic Analyzer) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Focus Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recommendation Box */}
          <div className="bg-[#1f2d44] border border-indigo-500/30 text-white rounded-2xl p-6 shadow-sm overflow-hidden relative">
            {/* Background elements */}
            <div className="absolute right-0 bottom-0 opacity-5 transform translate-x-12 translate-y-12 select-none pointer-events-none">
              <BrainCircuit className="h-64 w-64" />
            </div>

            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Recommended Next Step</span>
            <h3 className="text-xl font-bold font-display mt-2 text-slate-100">{rec.title}</h3>
            <p className="text-sm text-slate-300 mt-2 max-w-xl leading-relaxed">
              {rec.desc}
            </p>
            <button
              onClick={() => onNavigate(rec.targetTab)}
              className="mt-5 inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all active:scale-95"
            >
              {rec.actionLabel}
              <ChevronRight className="ml-1.5 h-4 w-4" />
            </button>
          </div>

          {/* Module Selector Deck */}
          <div>
            <h3 className="text-lg font-semibold font-display text-slate-100 mb-4">Study Preparation Modules</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => onNavigate('coding')}
                className="group p-5 bg-[#1e293b]/85 text-left border border-slate-800 hover:border-indigo-500/60 hover:bg-[#1e293b] rounded-2xl transition-all shadow-sm duration-150 hover:shadow-md cursor-pointer"
              >
                <div className="p-3 bg-indigo-950/60 group-hover:bg-indigo-900/60 text-indigo-400 rounded-xl inline-block transition-colors border border-indigo-900/40">
                  <Code2 className="h-5 w-5" />
                </div>
                <h4 className="text-base font-bold text-slate-100 mt-4 group-hover:text-indigo-400 transition-colors">Coding Challenges</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Practice {targetCount} interview questions categorized by topics with instant AI code evaluations and complexities reporting.
                </p>
                <div className="flex items-center text-xs text-indigo-400 font-bold mt-4">
                  Open practices <ChevronRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>

              <button
                onClick={() => onNavigate('mock')}
                className="group p-5 bg-[#1e293b]/85 text-left border border-slate-800 hover:border-emerald-500/60 hover:bg-[#1e293b] rounded-2xl transition-all shadow-sm duration-150 hover:shadow-md cursor-pointer"
              >
                <div className="p-3 bg-emerald-950/60 group-hover:bg-emerald-900/60 text-emerald-400 rounded-xl inline-block transition-colors border border-emerald-900/40">
                  <BrainCircuit className="h-5 w-5" />
                </div>
                <h4 className="text-base font-bold text-slate-100 mt-4 group-hover:text-emerald-400 transition-colors">Simulated Live Mocks</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Initiate complete chat mocks testing your technical theories, communications, and structural feedback timing.
                </p>
                <div className="flex items-center text-xs text-emerald-400 font-bold mt-4">
                  Launch simulation <ChevronRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>

              <button
                onClick={() => onNavigate('behavioral')}
                className="group p-5 bg-[#1e293b]/85 text-left border border-slate-800 hover:border-amber-500/60 hover:bg-[#1e293b] rounded-2xl transition-all shadow-sm duration-150 hover:shadow-md cursor-pointer"
              >
                <div className="p-3 bg-amber-950/60 group-hover:bg-amber-900/60 text-amber-400 rounded-xl inline-block transition-colors border border-amber-900/40">
                  <Star className="h-5 w-5" />
                </div>
                <h4 className="text-base font-bold text-slate-100 mt-4 group-hover:text-amber-400 transition-colors">STAR Behavioral Training</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Prepare compelling narrative structures under high-yield behavioral questions guided by automatic STAR grading.
                </p>
                <div className="flex items-center text-xs text-amber-400 font-bold mt-4">
                  Prepare response <ChevronRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>

              <button
                onClick={() => onNavigate('theory')}
                className="group p-5 bg-[#1e293b]/85 text-left border border-slate-800 hover:border-purple-500/60 hover:bg-[#1e293b] rounded-2xl transition-all shadow-sm duration-150 hover:shadow-md cursor-pointer"
              >
                <div className="p-3 bg-purple-950/60 group-hover:bg-purple-900/60 text-purple-400 rounded-xl inline-block transition-colors border border-purple-900/40">
                  <BookOpen className="h-5 w-5" />
                </div>
                <h4 className="text-base font-bold text-slate-100 mt-4 group-hover:text-purple-400 transition-colors">Core Theory Q\'s</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Challenge yourself with system design, architectural, and memory-management conceptual checks.
                </p>
                <div className="flex items-center text-xs text-purple-400 font-bold mt-4">
                  Review concepts <ChevronRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Right Segment - Topic Strengths & Recommended Practices */}
        <div className="space-y-6">
          {/* Curated Checklist */}
          <div className="bg-[#1e293b]/85 p-5 border border-slate-800 rounded-2xl shadow-sm">
            <h3 className="text-base font-bold font-display text-slate-100 mb-3 flex items-center gap-2">
              <Activity className="h-4 w-4 text-indigo-400" />
              Syllabus Coverage Tracking
            </h3>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed font-normal">
              We recommend solving at least 1 coding challenge per domain.
            </p>

            <div className="space-y-2.5">
              {[
                { label: 'Arrays & Strings', solved: solvedCount > 0 },
                { label: 'Hash Maps & Lookups', solved: solvedProblems.some(s => s.challengeId === 'easy-1' || s.challengeId === 'easy-8') },
                { label: 'Linked Lists & Trees', solved: solvedProblems.some(s => s.challengeId === 'easy-4' || s.challengeId === 'easy-5') },
                { label: 'Stacks & Queues', solved: solvedProblems.some(s => s.challengeId === 'easy-3' || s.challengeId === 'easy-9') },
                { label: 'Graphs & BFS/DFS', solved: solvedProblems.some(s => s.challengeId === 'medium-19' || s.challengeId === 'medium-20') },
                { label: 'Recursion & Dynamic Programming', solved: solvedProblems.some(s => s.challengeId === 'easy-6' || s.challengeId === 'medium-22') },
                { label: 'OOP Encapsulation', solved: solvedProblems.some(s => s.challengeId === 'easy-10' || s.challengeId === 'easy-11') },
                { label: 'APIs & Databases (SQL)', solved: solvedProblems.some(s => s.challengeId === 'easy-12' || s.challengeId === 'medium-24') }
              ].map((domain, i) => (
                <div key={i} className="flex items-center justify-between p-2.5 bg-[#172237] border border-slate-800/60 rounded-lg">
                  <span className="text-xs font-semibold text-slate-300">{domain.label}</span>
                  {domain.solved ? (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950/60 text-emerald-400 border border-emerald-900/40">
                      Completed
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-500 border border-slate-700/40">
                      Pending
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Feedback Support Rule Banner */}
          <div className="bg-amber-950/20 border border-amber-900/40 rounded-2xl p-4 flex gap-3 text-amber-255 text-amber-200 leading-relaxed text-xs">
            <AlertTriangle className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <div className="font-normal">
              <strong className="font-semibold block mb-0.5 text-amber-300">Note from your Coach:</strong>
              Don't search for solutions immediately! Real interviewers evaluate *how you think* and *how you optimize* structured code layouts. Strive to describe your strategy out loud!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
