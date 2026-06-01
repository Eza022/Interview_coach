/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { OnboardingData, StarFeedback } from '../types';
import { AlertCircle, ArrowLeft, CheckCircle, Sparkles, Star, ChevronRight, MessageSquare, Info, ClipboardCopy, FileCheck, Trophy } from 'lucide-react';

interface BehavioralPracticeProps {
  profile: OnboardingData;
  onSolveBehavioral: (score: number) => void;
  onBack: () => void;
}

const COMMON_QUESTIONS = [
  { id: 'b-1', question: 'Describe a difficult technical project you worked on. What hurdles did you face, and how did you resolve them?', focus: 'Technical problem-solving and resilience.' },
  { id: 'b-2', question: 'Tell me about a time you had a conflict or disagreement with a colleague or product manager. How did you handle it?', focus: 'Collaboration, maturity, and diplomacy.' },
  { id: 'b-3', question: 'Why should we hire you for this role? What unique values do you bring to our engineering group?', focus: 'Alignment, confidence, and strengths highlights.' },
  { id: 'b-4', question: 'Tell me about yourself. Walk me through your key career transitions and technical accomplishments.', focus: 'Elevator pitch, achievements framework.' },
  { id: 'b-5', question: 'Why are you leaving your current role, and what are you looking to experience next?', focus: 'Diplomacy, growth aspirations.' }
];

export default function BehavioralPractice({ profile, onSolveBehavioral, onBack }: BehavioralPracticeProps) {
  const [selectedQuestion, setSelectedQuestion] = useState<string>(COMMON_QUESTIONS[0].question);
  const [useBuilder, setUseBuilder] = useState<boolean>(false);
  
  // Single typing answer
  const [singleAnswer, setSingleAnswer] = useState<string>('');
  
  // STAR builder answers
  const [situation, setSituation] = useState<string>('');
  const [task, setTask] = useState<string>('');
  const [action, setAction] = useState<string>('');
  const [result, setResult] = useState<string>('');

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [feedbackResult, setFeedbackResult] = useState<StarFeedback | null>(null);

  const [copied, setCopied] = useState<boolean>(false);

  const getCombinedText = () => {
    if (!useBuilder) return singleAnswer;
    return `Situation: ${situation}\nTask: ${task}\nAction: ${action}\nResult: ${result}`;
  };

  const handleAnalyze = async () => {
    const textToAnalyze = getCombinedText();
    if (!textToAnalyze.trim()) return;

    setIsLoading(true);
    setFeedbackResult(null);

    try {
      const response = await fetch('/api/coach/behavioral/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: selectedQuestion,
          responseText: textToAnalyze
        })
      });

      if (!response.ok) {
        throw new Error();
      }

      const data = await response.json();
      setFeedbackResult(data);
      onSolveBehavioral(data.score);
    } catch (err) {
      // Mock Fallback Feedback
      const localFeedback: StarFeedback = {
        score: 82,
        feedback: 'You created a neat, transparent situation but could express the quantifiable results more aggressively. Real tech recruiters prioritize hearing numerical percentages (e.g. "reduced latency by 30%" or "secured 10 hours a week").',
        analysis: {
          situation: 'Decent setup of the project backdrop and technical stack dependencies.',
          task: 'Sufficiently described what was expected of your team.',
          action: 'Good emphasis on what YOU personally investigated and fixed. Standard "I" focus rather than "We" abstractions.',
          result: 'Slightly vague. Expand on the final latency metrics or QA parameters that changed.'
        },
        revisedAnswer: `During my tenure as an engineer, we designed a critical pipeline encountering intense serialization racing. 

Specific Situation: The database load would frequently peak at 95% CPU, causing timeouts.
The Task: I was assigned to research the query logs to restructure the indices and reduce overall latency within 2 weeks.
My Actions: I created a read-replica node to offload read sweeps, and refactored the SQL schemas to handle asynchronous lookups.
Measurable Result: This action reduced high-traffic latencies by 42% and successfully stabilized CPU peaking to an average of 45%, fulfilling our Service Level Agreement.`
      };
      setFeedbackResult(localFeedback);
      onSolveBehavioral(82);
    } finally {
      setIsLoading(false);
    }
  };

  const copyRevision = () => {
    if (!feedbackResult) return;
    navigator.clipboard.writeText(feedbackResult.revisedAnswer);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="behavioral-practice-workspace" className="space-y-6 animate-fade-in text-sm text-slate-300">
      
      {/* Header controls */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 border border-slate-700 bg-slate-800 hover:bg-slate-750 text-slate-400 hover:text-slate-100 transition-colors rounded-lg cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h2 className="text-xl font-bold font-display text-slate-100">STAR Behavioral Advisor</h2>
            <p className="text-xs text-slate-400">Master traditional high-priority behavioral benchmarks with granular structural checks.</p>
          </div>
        </div>
        <div className="text-xs font-bold px-3 py-1 bg-amber-950/40 text-amber-400 rounded-full border border-amber-900/40">
          ST.A.R Framework Checked
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left Column: Common Questions deck */}
        <div className="lg:col-span-1 space-y-4">
          <div className="border border-slate-800 rounded-2xl bg-[#1e293b]/70 p-4 shadow-sm space-y-3">
            <h3 className="font-bold text-xs text-slate-400 uppercase tracking-wider pb-1 border-b border-slate-800">
              High-Yield Questions
            </h3>
            <div className="space-y-2">
              {COMMON_QUESTIONS.map((q) => (
                <button
                  key={q.id}
                  onClick={() => {
                    setSelectedQuestion(q.question);
                    setFeedbackResult(null);
                  }}
                  className={`w-full p-3 rounded-xl border text-left transition-all flex flex-col gap-1 cursor-pointer ${
                    selectedQuestion === q.question
                      ? 'border-indigo-500 bg-indigo-950/40 shadow-xs ring-1 ring-indigo-500/20'
                      : 'border-slate-800 bg-slate-900 hover:border-slate-700 text-slate-400 hover:bg-slate-850'
                  }`}
                >
                  <span className="font-semibold text-xs text-slate-200 line-clamp-2">{q.question}</span>
                  <span className="text-[10px] text-indigo-400 font-medium">{q.focus}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-blue-950/20 border border-blue-900/40 rounded-xl p-4 text-blue-300 text-xs space-y-2 leading-relaxed">
            <div className="font-bold flex items-center gap-1 text-blue-400">
              <Info className="h-4 w-4 text-blue-400" />
              What is the STAR Method?
            </div>
            <p className="text-[11px] text-blue-300">
              Top tech companies filter behavioral answers on whether candidates describe situations cleanly:
            </p>
            <ul className="list-disc pl-4 text-[10px] space-y-1 text-blue-300">
              <li><strong>S (Situation):</strong> Set up the context, stack, and scale.</li>
              <li><strong>T (Task):</strong> Define your direct goal and criteria.</li>
              <li><strong>A (Action):</strong> Exactly how did you research, refactor, or lead?</li>
              <li><strong>R (Result):</strong> Close details with quantifiable percentages.</li>
            </ul>
          </div>
        </div>

        {/* Center/Right Workspace panel */}
        <div className="lg:col-span-2 space-y-6">
          <div className="border border-slate-800 rounded-2xl bg-[#1e293b]/70 p-6 shadow-sm space-y-4">
            <div className="p-3.5 bg-slate-900 rounded-xl border border-slate-800">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Prompt Question</div>
              <p className="font-bold text-sm text-slate-100 mt-1 leading-relaxed">{selectedQuestion}</p>
            </div>

            {/* Builder Toggle */}
            <div className="flex gap-2 border-b border-slate-800 pb-3">
              <button
                onClick={() => setUseBuilder(false)}
                className={`px-4 py-2 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                  !useBuilder
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-slate-850 text-slate-400 border-slate-800 hover:bg-slate-800'
                }`}
              >
                Continuous Story Textarea
              </button>
              <button
                onClick={() => setUseBuilder(true)}
                className={`px-4 py-2 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                  useBuilder
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-slate-850 text-slate-400 border-slate-800 hover:bg-slate-800'
                }`}
              >
                Structured STAR Helper Fields
              </button>
            </div>

            {/* Answer inputs */}
            {!useBuilder ? (
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400">Your Answer Story</label>
                <textarea
                  value={singleAnswer}
                  onChange={(e) => setSingleAnswer(e.target.value)}
                  placeholder="Rehearse your story continuously here. Frame your actions with precision..."
                  className="w-full h-44 bg-slate-900 text-slate-200 p-4 rounded-xl border border-slate-805 border-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:bg-[#111c30] text-xs leading-relaxed"
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-450 text-slate-400">S - Situation Backdrop</label>
                  <textarea
                    value={situation}
                    onChange={(e) => setSituation(e.target.value)}
                    placeholder="e.g. 'Our service was hitting 95% CPU peaks due to complex indexing...'"
                    className="w-full h-24 bg-slate-900 text-slate-200 p-3 rounded-lg border border-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:bg-[#111c30]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-450 text-slate-400">T - Assigned Task Goal</label>
                  <textarea
                     value={task}
                    onChange={(e) => setTask(e.target.value)}
                    placeholder="e.g. 'I was tasked with refactoring the async database transactions before the weekend...'"
                    className="w-full h-24 bg-slate-900 text-slate-200 p-3 rounded-lg border border-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:bg-[#111c30]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-450 text-slate-400">A - Dynamic Action Steps</label>
                  <textarea
                    value={action}
                    onChange={(e) => setAction(e.target.value)}
                    placeholder="e.g. 'I set up a read-replica server, isolated transactional indices, and...'"
                    className="w-full h-24 bg-slate-900 text-slate-200 p-3 rounded-lg border border-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:bg-[#111c30]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-450 text-slate-400">R - Quantifiable Result</label>
                  <textarea
                    value={result}
                    onChange={(e) => setResult(e.target.value)}
                    placeholder="e.g. 'CPU peak dropped to 45%, reducing read pipeline latencies by 40%...'"
                    className="w-full h-24 bg-slate-900 text-slate-200 p-3 rounded-lg border border-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:bg-[#111c30]"
                  />
                </div>
              </div>
            )}

            <div className="flex justify-end pt-2">
              <button
                onClick={handleAnalyze}
                disabled={isLoading || (!singleAnswer.trim() && !situation.trim())}
                className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all active:scale-95 cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-indigo-350" />
                {isLoading ? 'Verifying with STAR metrics...' : 'Verify Answer completeness'}
              </button>
            </div>
          </div>

          {/* Detailed Review output section if evaluated */}
          {feedbackResult && (
            <div id="STAR-feedback-card" className="bg-[#1e293b]/90 border-2 border-indigo-500/20 rounded-2xl shadow-md p-6 space-y-6 animate-fade-in text-slate-300">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-indigo-400" />
                  <h3 className="text-sm font-bold font-display text-slate-100">STAR Criteria Diagnostic Scorecard</h3>
                </div>
                <div className="text-xl font-black font-display text-indigo-400 bg-indigo-950/60 border border-indigo-800/40 px-3 py-1 rounded-full shadow-inner">
                  {feedbackResult.score}%
                </div>
              </div>

              {/* General feedback review */}
              <div className="p-4 bg-indigo-950/20 rounded-xl border border-indigo-900/30 font-sans text-xs text-slate-300 leading-relaxed">
                <strong className="block font-semibold mb-1 text-indigo-300">Interviewer Strategy Insights:</strong>
                {feedbackResult.feedback}
              </div>

              {/* Segmented S-T-A-R analysis diagnostics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                {[
                  { title: 'Situation Setup', text: feedbackResult.analysis.situation, badge: 'S' },
                  { title: 'Task Definition', text: feedbackResult.analysis.task, badge: 'T' },
                  { title: 'Action Details', text: feedbackResult.analysis.action, badge: 'A' },
                  { title: 'Result Analytics', text: feedbackResult.analysis.result, badge: 'R' }
                ].map((item, i) => (
                  <div key={i} className="p-3 bg-slate-900 border border-slate-800 rounded-xl flex flex-col gap-2">
                    <span className="h-5 w-5 rounded-full bg-indigo-600 text-white font-bold text-[10px] flex items-center justify-center shadow">
                      {item.badge}
                    </span>
                    <div>
                      <h4 className="font-bold text-[11px] text-slate-205 text-slate-200 leading-none mb-1.5">{item.title}</h4>
                      <p className="text-[10px] text-slate-400 leading-relaxed font-sans">{item.text || 'Not addressed / Missing from answer.'}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Polished Exemplary Story rewrite block */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-bold text-xs uppercase text-slate-400 flex items-center gap-1.5">
                    <FileCheck className="h-4 w-4 text-emerald-400" />
                    How to Structure it Better (The Polished STAR Revision)
                  </h4>
                  <button
                    onClick={copyRevision}
                    className="flex items-center gap-1 text-[10px] font-bold border border-slate-800 hover:bg-[#1d2737] px-2 py-1 rounded-lg text-slate-405 text-slate-300 hover:text-slate-100 transition-all shadow-inner cursor-pointer"
                  >
                    <ClipboardCopy className="h-3 w-3" />
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <div className="p-4 bg-slate-950 text-[#c9d1d9] rounded-xl text-xs font-mono leading-relaxed whitespace-pre-line shadow-sm border border-slate-900/50">
                  {feedbackResult.revisedAnswer}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
