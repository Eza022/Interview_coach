/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { OnboardingData, TargetRole, ExperienceLevel } from '../types';
import { Briefcase, Code, Award, CheckCircle, ArrowRight } from 'lucide-react';

interface OnboardingProps {
  onComplete: (data: OnboardingData, initialMode: string) => void;
}

const ROLES: TargetRole[] = [
  'Frontend',
  'Backend',
  'Full Stack',
  'Mobile',
  'Data Engineering',
  'DevOps'
];

const LANGUAGES = [
  'JavaScript',
  'TypeScript',
  'Python',
  'Java',
  'Go',
  'C#',
  'C++',
  'Rust',
  'Vue.js',
  'Dart'
];

const EXPERIENCE_LEVELS: ExperienceLevel[] = ['Beginner', 'Junior', 'Intermediate', 'Senior'];

const START_MODES = [
  { id: 'coding', label: 'Coding Challenge Practice', desc: 'Solve 30 curated interview problems with real-time AI reviews.' },
  { id: 'mock', label: 'Interactive Mock Interview', desc: 'Engage in a live, timed conversation simulation with a Senior Tech Lead.' },
  { id: 'behavioral', label: 'Behavioral Prep (STAR)', desc: 'Rehearse stories like "Describe a difficult project" with structured checks.' },
  { id: 'theory', label: 'Technical Theory Q\'s', desc: 'Tackle high-yield system design and language conceptual mock questions.' }
];

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [role, setRole] = useState<TargetRole>('Full Stack');
  const [language, setLanguage] = useState<string>('TypeScript');
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>('Intermediate');
  const [initialMode, setInitialMode] = useState<string>('coding');

  const [step, setStep] = useState<number>(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete({
      role,
      language,
      experienceLevel,
      onboarded: true
    }, initialMode);
  };

  return (
    <div id="onboarding-container" className="min-h-screen bg-[#0F172A] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center mb-4">
          <div className="h-12 w-12 rounded-xl bg-indigo-950/50 border border-indigo-805/40 border-indigo-500/30 flex items-center justify-center text-indigo-400 font-semibold text-xl font-display shadow-md">
            AI
          </div>
        </div>
        <h2 className="text-center text-3xl font-bold font-display text-slate-100 tracking-tight">
          AI Interview Preparation Coach
        </h2>
        <p className="mt-2 text-center text-sm text-slate-400">
          Set up your profile to receive personalized coding problems and mock parameters.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl">
        <div className="bg-[#1e293b]/85 py-8 px-6 shadow-sm border border-slate-800 rounded-2xl sm:px-10">
          
          {/* Step Progress Bar */}
          <div id="step-indicators" className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800/60">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors duration-200 ${
                    step >= s
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-800 text-slate-500'
                  }`}
                >
                  {s}
                </div>
                {s < 4 && (
                  <div
                    className={`h-0.5 w-12 sm:w-16 mx-2 transition-colors duration-200 ${
                      step > s ? 'bg-indigo-650 bg-indigo-600' : 'bg-slate-800'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Target Role */}
            {step === 1 && (
              <div id="step-role" className="animate-fade-in space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <Briefcase className="h-5 w-5 text-indigo-400" />
                  <label className="block text-base font-semibold text-slate-100">
                    Question 1: What role are you preparing for?
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {ROLES.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`p-4 text-left rounded-xl border text-sm font-medium transition-all duration-150 flex flex-col justify-between h-24 cursor-pointer ${
                        role === r
                          ? 'border-indigo-500 bg-[#151f32]/60 text-slate-100 ring-2 ring-indigo-550 bg-slate-900/40 ring-indigo-500/20'
                          : 'border-slate-800/60 hover:border-slate-700 text-slate-300 bg-[#0F172A] hover:bg-slate-900/60'
                      }`}
                    >
                      <span className="font-semibold block">{r} Engineer</span>
                      <span className="text-xs text-slate-400 font-normal">Apply targeted technical evaluations</span>
                    </button>
                  ))}
                </div>
                <div className="flex justify-end pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="flex items-center justify-center bg-indigo-600 hover:bg-indigo-550 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all active:scale-95 cursor-pointer animate-fade-in"
                  >
                    Next Question <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Language choice */}
            {step === 2 && (
              <div id="step-language" className="animate-fade-in space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <Code className="h-5 w-5 text-indigo-400" />
                  <label className="block text-base font-semibold text-slate-100">
                    Question 2: What programming language would you like to use?
                  </label>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLanguage(lang)}
                      className={`py-3 px-2 text-center rounded-lg border text-sm font-bold transition-all cursor-pointer ${
                        language === lang
                          ? 'border-indigo-500 bg-[#151f32]/60 text-slate-100 ring-2 ring-indigo-500/20'
                          : 'border-slate-800/60 hover:border-slate-705 text-slate-300 bg-[#0F172A] hover:bg-slate-900'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
                <div className="flex justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-5 py-2.5 text-sm font-bold text-slate-400 hover:text-slate-200 transition-all cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="flex items-center justify-center bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    Next Question <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Experience level */}
            {step === 3 && (
              <div id="step-experience" className="animate-fade-in space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <Award className="h-5 w-5 text-indigo-400" />
                  <label className="block text-base font-semibold text-slate-100">
                    Question 3: What is your current experience level?
                  </label>
                </div>
                <div className="space-y-2">
                  {EXPERIENCE_LEVELS.map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setExperienceLevel(level)}
                      className={`w-full p-4 text-left rounded-xl border text-sm font-medium transition-all duration-150 flex items-center justify-between cursor-pointer ${
                        experienceLevel === level
                          ? 'border-indigo-500 bg-[#151f32]/60 text-slate-100 ring-2 ring-indigo-500/20'
                          : 'border-slate-800/65 hover:border-slate-700 text-slate-350 bg-[#0F172A] hover:bg-slate-900/60'
                      }`}
                    >
                      <div>
                        <span className="font-semibold block text-slate-100">{level} Developer</span>
                        <span className="text-xs text-slate-400 font-normal">
                          {level === 'Beginner' && 'Fundamental algorithmic structures and syntax focus.'}
                          {level === 'Junior' && 'Emphasis on functional algorithms, debugging, and simple structures.'}
                          {level === 'Intermediate' && 'Focus on design patterns, time complexities, and systems integration.'}
                          {level === 'Senior' && 'Demands deep performance scaling tradeoffs, databases, and system architectures.'}
                        </span>
                      </div>
                      {experienceLevel === level && <CheckCircle className="h-5 w-5 text-indigo-400 flex-shrink-0" />}
                    </button>
                  ))}
                </div>
                <div className="flex justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-5 py-2.5 text-sm font-bold text-slate-400 hover:text-slate-200 transition-all cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="flex items-center justify-center bg-indigo-600 hover:bg-indigo-555 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    Next Question <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Initial Focus / Mode */}
            {step === 4 && (
              <div id="step-focus" className="animate-fade-in space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="h-5 w-5 text-indigo-400" />
                  <label className="block text-base font-semibold text-slate-100">
                    Question 4: What study module would you like to start with?
                  </label>
                </div>
                <div className="space-y-3">
                  {START_MODES.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setInitialMode(mode.id)}
                      className={`w-full p-4 text-left rounded-xl border text-sm font-medium transition-all duration-150 flex items-center justify-between cursor-pointer ${
                        initialMode === mode.id
                          ? 'border-indigo-500 bg-[#151f32]/60 text-slate-100 ring-2 ring-indigo-500/20'
                          : 'border-slate-800/65 hover:border-slate-700 text-slate-350 bg-[#0F172A] hover:bg-slate-900/60'
                      }`}
                    >
                      <div className="pr-4">
                        <span className="font-bold block text-slate-150 text-slate-200">{mode.label}</span>
                        <span className="text-xs text-slate-400 font-normal">{mode.desc}</span>
                      </div>
                      {initialMode === mode.id && <CheckCircle className="h-5 w-5 text-indigo-400 flex-shrink-0" />}
                    </button>
                  ))}
                </div>
                <div className="flex justify-between pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="px-5 py-2.5 text-sm font-bold text-slate-400 hover:text-slate-200 transition-all cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex items-center justify-center bg-indigo-650 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    Enter AI Classroom
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
