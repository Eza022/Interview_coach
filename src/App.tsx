/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import CodingPractice from './components/CodingPractice';
import MockInterviewView from './components/MockInterviewView';
import BehavioralPractice from './components/BehavioralPractice';
import TechnicalTheory from './components/TechnicalTheory';
import { OnboardingData, SolvedProblem } from './types';
import { LayoutDashboard, Code, BrainCircuit, Star, BookOpen, Settings2, LogOut, Award } from 'lucide-react';

export default function App() {
  // --- STATE FOR USER PROGRESS HERE---
  const [profile, setProfile] = useState<OnboardingData | null>(null);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  
  const [solvedProblems, setSolvedProblems] = useState<SolvedProblem[]>([]);
  const [mockScores, setMockScores] = useState<number[]>([]);
  const [behavioralScores, setBehavioralScores] = useState<number[]>([]);

  // --- LOCALSTORAGE PERSISTENCE ENGAGEMENTS ---
  useEffect(() => {
    // 1. Onboarding configuration load
    const storedOnboarding = localStorage.getItem('interview_onboarding');
    if (storedOnboarding) {
      try {
        setProfile(JSON.parse(storedOnboarding));
      } catch (e) {
        setProfile(null);
      }
    }

    // 2. Load solved coding challenges
    const storedSolved = localStorage.getItem('interview_solved_challenges');
    if (storedSolved) {
      try {
        setSolvedProblems(JSON.parse(storedSolved));
      } catch (e) {
        setSolvedProblems([]);
      }
    }

    // 3. Load historic ratings
    const storedMocks = localStorage.getItem('interview_mock_scores');
    if (storedMocks) {
      try {
        setMockScores(JSON.parse(storedMocks));
      } catch (e) {
        setMockScores([]);
      }
    }

    const storedBehaviorals = localStorage.getItem('interview_behavioral_scores');
    if (storedBehaviorals) {
      try {
        setBehavioralScores(JSON.parse(storedBehaviorals));
      } catch (e) {
        setBehavioralScores([]);
      }
    }
  }, []);

  // On onboarding submit
  const handleOnboardingComplete = (data: OnboardingData, initialMode: string) => {
    localStorage.setItem('interview_onboarding', JSON.stringify(data));
    setProfile(data);
    setActiveTab(initialMode || 'dashboard');
  };

  // On Reset profile target options
  const handleResetOnboarding = () => {
    localStorage.removeItem('interview_onboarding');
    setProfile(null);
    setActiveTab('dashboard');
  };

  // Solve callback
  const handleSolveCodingChallenge = (
    challengeId: string,
    code: string,
    status: 'solved' | 'needs_work',
    feedback: string,
    complexity?: { time: string; space: string }
  ) => {
    const updated = [...solvedProblems.filter(p => p.challengeId !== challengeId)];
    const record: SolvedProblem = {
      challengeId,
      language: profile?.language || 'typescript',
      code,
      timestamp: new Date().toISOString(),
      status,
      feedback,
      complexity
    };
    updated.push(record);
    setSolvedProblems(updated);
    localStorage.setItem('interview_solved_challenges', JSON.stringify(updated));
  };

  // Finish mock session rating append
  const handleFinishMockSession = (score: number) => {
    const updated = [...mockScores, score];
    setMockScores(updated);
    localStorage.setItem('interview_mock_scores', JSON.stringify(updated));
  };

  // Finish behavioral study rating append
  const handleFinishBehavioralScenario = (score: number) => {
    const updated = [...behavioralScores, score];
    setBehavioralScores(updated);
    localStorage.setItem('interview_behavioral_scores', JSON.stringify(updated));
  };

  // Average analytics calculator
  const getAverage = (arr: number[]) => {
    if (arr.length === 0) return null;
    const sum = arr.reduce((acc, current) => acc + current, 0);
    return Math.round(sum / arr.length);
  };

  const avgMockScore = getAverage(mockScores);
  const avgBehavioralScore = getAverage(behavioralScores);

  // If onboarding is unconfigured, display wizard introduction first
  if (!profile || !profile.onboarded) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-200 flex flex-col font-sans">
      
      {/* Upper Navigation Rail */}
      <header className="sticky top-0 z-40 bg-[#1e293b]/95 backdrop-blur-md border-b border-slate-800 shadow-sm px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16">
          
          {/* Logo brand */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="h-9 w-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-sm shadow-md shadow-indigo-600/20 font-display">
              AI
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-100 tracking-tight font-display leading-none">Interview Coach</h1>
              <span className="text-[10px] text-slate-400 font-semibold tracking-wide uppercase leading-none">Technical Prep Studio</span>
            </div>
          </div>

          {/* Center Tabs selection */}
          <nav role="navigation" className="hidden md:flex space-x-1">
            {[
              { id: 'dashboard', label: 'Home Dashboard', icon: LayoutDashboard },
              { id: 'coding', label: 'Coding IDE', icon: Code },
              { id: 'mock', label: 'Mock simulation', icon: BrainCircuit },
              { id: 'behavioral', label: 'Behavioral STAR', icon: Star },
              { id: 'theory', label: 'Core Theory', icon: BookOpen }
            ].map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    isSelected
                      ? 'bg-indigo-600/15 text-indigo-400 font-bold border border-indigo-500/30 shadow-sm'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Profile options */}
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-indigo-950/40 text-indigo-300 border border-indigo-700/50 text-[10px] font-bold">
              <Award className="h-3 w-3" />
              {profile.experienceLevel} {profile.role}
            </span>
            <button
              onClick={handleResetOnboarding}
              className="p-1.5 border border-slate-700 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-slate-200 transition-colors"
              title="Reset configuration parameters"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Study viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Render Active Stage Views */}
        {activeTab === 'dashboard' && (
          <Dashboard
            profile={profile}
            solvedProblems={solvedProblems}
            avgMockScore={avgMockScore}
            avgBehavioralScore={avgBehavioralScore}
            onNavigate={(id) => setActiveTab(id)}
            onResetOnboarding={handleResetOnboarding}
          />
        )}

        {activeTab === 'coding' && (
          <CodingPractice
            profile={profile}
            solvedProblems={solvedProblems}
            onSolve={handleSolveCodingChallenge}
            onBack={() => setActiveTab('dashboard')}
          />
        )}

        {activeTab === 'mock' && (
          <MockInterviewView
            profile={profile}
            onFinishMock={handleFinishMockSession}
            onBack={() => setActiveTab('dashboard')}
          />
        )}

        {activeTab === 'behavioral' && (
          <BehavioralPractice
            profile={profile}
            onSolveBehavioral={handleFinishBehavioralScenario}
            onBack={() => setActiveTab('dashboard')}
          />
        )}

        {activeTab === 'theory' && (
          <TechnicalTheory
            profile={profile}
            onSolveTheory={handleFinishBehavioralScenario} // we can reuse score array helper trackers
            onBack={() => setActiveTab('dashboard')}
          />
        )}
      </main>

      {/* Unified professional Footer */}
      <footer className="border-t border-slate-800 bg-[#020617] py-6 mt-12 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-medium">
          <div>
            © 2026 AI Software Engineering Interview Prep Chamber. Crafted under Sandbox and Gemini guidelines.
          </div>
          <div className="flex gap-4">
            <span className="text-indigo-400 hover:underline cursor-pointer" onClick={() => setActiveTab('coding')}>Coding Syllabus</span>
            <span>•</span>
            <span className="text-indigo-400 hover:underline cursor-pointer" onClick={() => setActiveTab('mock')}>Live Simulation</span>
            <span>•</span>
            <span className="text-indigo-400 hover:underline cursor-pointer" onClick={() => setActiveTab('behavioral')}>STAR Advisor</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
