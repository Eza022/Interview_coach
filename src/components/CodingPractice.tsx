/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import ts from 'typescript';
import { OnboardingData, SolvedProblem, CodingChallenge, Difficulty } from '../types';
import { CODING_CHALLENGES } from '../data/challenges';
import { Play, Send, Sparkles, Code, CheckCircle, AlertCircle, BookOpen, Clock, Copy, ArrowLeft, ArrowRight, BookMarked, HelpCircle } from 'lucide-react';

interface CodingPracticeProps {
  profile: OnboardingData;
  solvedProblems: SolvedProblem[];
  onSolve: (problemId: string, code: string, status: 'solved' | 'needs_work', feedback: string, complexity?: { time: string; space: string }) => void;
  onBack: () => void;
}

export default function CodingPractice({ profile, solvedProblems, onSolve, onBack }: CodingPracticeProps) {
  // Navigation & filtering state
  const [difficultyFilter, setDifficultyFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [selectedChallenge, setSelectedChallenge] = useState<CodingChallenge>(CODING_CHALLENGES[0]);
  
  // Editor values
  const [editorLang, setEditorLang] = useState<string>(profile.language.toLowerCase());
  const [code, setCode] = useState<string>('');
  
  // Side panel tabs: 'description' or 'coach'
  const [leftTab, setLeftTab] = useState<'description' | 'coach'>('description');
  
  // AI Coach Chat State alongside editor
  const [chatInput, setChatInput] = useState<string>('');
  const [chatHistory, setChatHistory] = useState<Array<{ sender: 'user' | 'coach'; text: string }>>([
    { sender: 'coach', text: 'Hi! I am your Interview Coach. Get stuck? Let me know and I will provide subtle, guiding hints without spoiling the final code!' }
  ]);
  const [isCoachLoading, setIsCoachLoading] = useState<boolean>(false);

  // Evaluation & review states
  const [isReviewLoading, setIsReviewLoading] = useState<boolean>(false);
  const [reviewResult, setReviewResult] = useState<any>(null);
  
  // Simulated compile logs
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [isCompiling, setIsCompiling] = useState<boolean>(false);

  // Auto-load starter template code upon challenge changes
  useEffect(() => {
    const template = selectedChallenge.starterCode[editorLang] || selectedChallenge.starterCode['typescript'] || '';
    
    // Check if user has previously submitted code for this challenge
    const progress = solvedProblems.find(p => p.challengeId === selectedChallenge.id);
    if (progress) {
      setCode(progress.code);
    } else {
      setCode(template);
    }
    
    // Reset review outputs and logs
    setReviewResult(null);
    setConsoleLogs([]);
    setLeftTab('description');
    setChatHistory([
      { sender: 'coach', text: `You are practicing "${selectedChallenge.title}". Ask me any questions on how to structure your algorithm, optimize Space, or run test configurations!` }
    ]);
  }, [selectedChallenge, editorLang, solvedProblems]);

  // Sync editor language selection with onboarding if main language changes
  useEffect(() => {
    setEditorLang(profile.language.toLowerCase());
  }, [profile.language]);

  // Derived categories
  const categories = Array.from(new Set(CODING_CHALLENGES.map(c => c.category)));

  // Filter 30 challenges
  const filteredChallenges = CODING_CHALLENGES.filter(c => {
    const matchesDiff = difficultyFilter === 'All' || c.difficulty === difficultyFilter;
    const matchesCat = categoryFilter === 'All' || c.category === categoryFilter;
    return matchesDiff && matchesCat;
  });

  // Editor line numbers builder
  const lineCount = code.split('\n').length;
  const lineNumbers = Array.from({ length: Math.max(lineCount, 1) }, (_, i) => i + 1);

  // Function to copy reference ideal solution code block
  const [copiedReview, setCopiedReview] = useState<boolean>(false);
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedReview(true);
    setTimeout(() => setCopiedReview(false), 2000);
  };

  const extractFunctionName = (source: string) => {
    const fnMatch = source.match(/function\s+([A-Za-z_$][\w$]*)\s*\(/);
    if (fnMatch) return fnMatch[1];

    const arrowMatch = source.match(/(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*\(?[\s\S]*?=>/);
    if (arrowMatch) return arrowMatch[1];

    return null;
  };

  const transpileTypeScriptToJs = (source: string) => {
    try {
      return ts.transpileModule(source, {
        compilerOptions: {
          target: ts.ScriptTarget.ES2020,
          module: ts.ModuleKind.ESNext,
          jsx: ts.JsxEmit.None,
          removeComments: true,
        },
      }).outputText;
    } catch (error) {
      return null;
    }
  };

  const runJsTestsInWorker = (source: string, functionName: string, testCases: typeof selectedChallenge.testCases) => {
    return new Promise<string[]>((resolve) => {
      const workerCode = [
        'function safeParse(value) {',
        '  try {',
        '    return new Function("return (" + value + ")")();',
        '  } catch {',
        '    return value;',
        '  }',
        '}',
        '',
        'function buildArgs(input) {',
        '  const names = [];',
        '  const values = {};',
        '  const assignments = input.split(",").map(s => s.trim());',
        '  ',
        '  for (let assignment of assignments) {',
        '    const eqIndex = assignment.indexOf("=");',
        '    if (eqIndex === -1) continue;',
        '    ',
        '    const name = assignment.substring(0, eqIndex).trim();',
        '    const valueStr = assignment.substring(eqIndex + 1).trim();',
        '    ',
        '    if (!name.match(/^[A-Za-z_$][\\w$]*$/)) continue;',
        '    ',
        '    names.push(name);',
        '    try {',
        '      values[name] = safeParse(valueStr);',
        '    } catch {',
        '      values[name] = valueStr;',
        '    }',
        '  }',
        '  ',
        '  return { names, values };',
        '}',
        '',
        'function normalize(value) {',
        '  if (value === undefined) return "undefined";',
        '  if (value === null) return "null";',
        '  if (Array.isArray(value)) {',
        '    return "[" + value.map(v => normalize(v)).join(",") + "]";',
        '  }',
        '  if (typeof value === "object") {',
        '    try {',
        '      return JSON.stringify(value);',
        '    } catch {',
        '      return String(value);',
        '    }',
        '  }',
        '  if (typeof value === "string") {',
        '    return "\\"" + value.replace(/\\\\/g, "\\\\\\\\").replace(/\\\\"/g, "\\\\\\"") + "\\"";',
        '  }',
        '  return String(value);',
        '}',
        '',
        'function isEqual(a, b) {',
        '  if (typeof a === "object" && a !== null && typeof b === "object" && b !== null) {',
        '    try {',
        '      return JSON.stringify(a) === JSON.stringify(b);',
        '    } catch {',
        '      return false;',
        '    }',
        '  }',
        '  return a === b;',
        '}',
        '',
        'self.onmessage = function (event) {',
        '  const { code, functionName, testCases } = event.data;',
        '  const logs = [',
        '    "> Compiling solution using JS sandbox...",',
        '    "> Running " + testCases.length + " live test cases:"',
        '  ];',
        '',
        '  let userFn;',
        '  try {',
        '    userFn = new Function(code + "; return " + functionName + ";")();',
        '  } catch (error) {',
        '    logs.push("✖ Syntax error: " + error.message);',
        '    self.postMessage(logs);',
        '    return;',
        '  }',
        '',
        '  if (typeof userFn !== "function") {',
        '    logs.push("✖ Function " + functionName + " not found in code.");',
        '    self.postMessage(logs);',
        '    return;',
        '  }',
        '',
        '  let passedCount = 0;',
        '  for (let index = 0; index < testCases.length; index += 1) {',
        '    const testCase = testCases[index];',
        '    logs.push("Test Case " + (index + 1) + ": " + testCase.input);',
        '    try {',
        '      const { names, values } = buildArgs(testCase.input);',
        '      const args = names.map((name) => values[name]);',
        '      const result = userFn(...args);',
        '      const actual = result === undefined && args.length > 0 ? values[names[0]] : result;',
        '      const expected = safeParse(testCase.output);',
        '      const passed = isEqual(actual, expected);',
        '      if (passed) {',
        '        passedCount += 1;',
        '        logs.push("✔ Expected: " + testCase.output + " | Observed: " + normalize(actual));',
        '      } else {',
        '        logs.push("✖ Expected: " + testCase.output + " | Observed: " + normalize(actual));',
        '        logs.push("  → Mismatch for: " + testCase.input);',
        '      }',
        '    } catch (error) {',
        '      logs.push("✖ Runtime: " + error.message);',
        '    }',
        '  }',
        '',
        '  logs.push("");',
        '  if (passedCount === testCases.length) {',
        '    logs.push("🎉 All " + testCases.length + " test cases passed!");',
        '  } else {',
        '    logs.push("🎯 Result: " + passedCount + "/" + testCases.length + " test cases passed.");',
        '  }',
        '  self.postMessage(logs);',
        '};'
      ].join('\n');

      const blob = new Blob([workerCode], { type: 'application/javascript' });
      const worker = new Worker(URL.createObjectURL(blob));
      const timeoutId = window.setTimeout(() => {
        worker.terminate();
        resolve(['⚠️ Execution timed out after 3 seconds.']);
      }, 3000);

      worker.onmessage = (event) => {
        window.clearTimeout(timeoutId);
        worker.terminate();
        resolve(event.data as string[]);
      };

      worker.postMessage({ code: source, functionName, testCases });
    });
  };

  // Run live JS/TS compile evaluations
  const handleRunTests = async () => {
    setIsCompiling(true);
    setConsoleLogs([]);

    const isJsOrTs = editorLang === 'javascript' || editorLang === 'typescript';
    
    if (!isJsOrTs) {
      setConsoleLogs([
        '⚠️ Live test execution: JavaScript & TypeScript only',
        '',
        'For ' + editorLang + ', use "Submit Real Review" for AI-powered analysis.',
        'The AI review will validate logic, complexity, and edge cases.',
        'Submit your code to get feedback from the interview coach.'
      ]);
      setIsCompiling(false);
      return;
    }

    let sourceCode = code;
    if (editorLang === 'typescript') {
      const transpiled = transpileTypeScriptToJs(code);
      if (!transpiled) {
        setConsoleLogs([
          '✖ TypeScript transpilation failed. Check your syntax.',
          'Verify type annotations and function declarations are valid TypeScript.'
        ]);
        setIsCompiling(false);
        return;
      }
      sourceCode = transpiled;
    }

    const functionName = extractFunctionName(sourceCode);
    if (!functionName) {
      setConsoleLogs([
        '⚠️ Could not find a function name.',
        'Use: function twoSum(nums, target) { } or const twoSum = (nums, target) => { }'
      ]);
      setIsCompiling(false);
      return;
    }

    const logs = await runJsTestsInWorker(sourceCode, functionName, selectedChallenge.testCases);
    setConsoleLogs(logs);
    setIsCompiling(false);
  };

  // Trigger server-side AI review of submitted logic
  const handleReviewCode = async () => {
    if (!code.trim()) return;
    setIsReviewLoading(true);
    setReviewResult(null);
    
    try {
      const response = await fetch('/api/coach/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problemTitle: selectedChallenge.title,
          problemDescription: selectedChallenge.description,
          code: code,
          language: editorLang,
          experienceLevel: profile.experienceLevel,
          role: profile.role
        })
      });
      
      if (!response.ok) {
        throw new Error('API server rate limited or unreachable.');
      }
      
      const data = await response.json();
      setReviewResult(data);

      // Only mark solved when review indicates an explicit pass
      const solvedStatus: 'solved' | 'needs_work' = data.passed === true ? 'solved' : 'needs_work';
      onSolve(
        selectedChallenge.id,
        code,
        solvedStatus,
        data.bugs || '',
        {
          time: data.complexity?.time || 'O(N)',
          space: data.complexity?.space || 'O(1)'
        }
      );
      
    } catch (e: any) {
      console.error(e);
      setReviewResult({
        bugs: '• Review currently offline. Local analysis: Verify boundary conditions.',
        complexity: { time: 'O(N)', space: 'O(1)', explanation: 'Failed to query the AI endpoint.' },
        suggestions: '• Check your loops indexing.\n• Use a HashSet lookup instead of nested indexOf array sweeps.',
        idealSolution: selectedChallenge.starterCode[editorLang] || '// Review unavailable offline.'
      });
    } finally {
      setIsReviewLoading(false);
    }
  };

  // Chat/Hint generation
  const handleSendHintQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isCoachLoading) return;

    const userMsg = chatInput;
    setChatInput('');
    setChatHistory(prev => [...prev, { sender: 'user', text: userMsg }]);
    setIsCoachLoading(true);
    setLeftTab('coach');

    try {
      const response = await fetch('/api/coach/hint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problemTitle: selectedChallenge.title,
          problemDescription: selectedChallenge.description,
          code: code,
          language: editorLang,
          experienceLevel: profile.experienceLevel,
          chatMessage: userMsg
        })
      });

      if (!response.ok) {
        throw new Error('Hints unavailable');
      }

      const data = await response.json();
      setChatHistory(prev => [...prev, { sender: 'coach', text: data.hint }]);
    } catch (err) {
      setChatHistory(prev => [...prev, { sender: 'coach', text: "Stuck? Try breaking the challenge down. For example, if we need a target value in an array sum, can we use a Hashmap index look-up of (target - current_number)?" }]);
    } finally {
      setIsCoachLoading(false);
    }
  };

  return (
    <div id="coding-practice-workspace" className="space-y-6 animate-fade-in">
      
      {/* Workspace Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 border border-slate-700 bg-slate-800 hover:bg-slate-750 rounded-lg text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h2 className="text-xl font-bold font-display text-slate-100">Syllabus Practice Deck</h2>
            <p className="text-xs text-slate-400">Pick any of the 30 curated interview coding questions, write code, and receive real-time big-O analysis.</p>
          </div>
        </div>
        <div className="text-xs font-semibold px-3 py-1 bg-slate-800 text-slate-300 rounded-full border border-slate-700">
          Onboarding Stack: {profile.language}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Left Side: 30 Curriculum problem selector */}
        <div id="sidebar-curriculum" className="lg:col-span-1 border border-slate-800 rounded-2xl bg-[#1e293b]/70 p-4 shadow-sm space-y-4 max-h-[750px] overflow-y-auto">
          <div className="font-bold text-sm text-slate-100 border-b border-slate-800 pb-2">30 Interview Problems</div>
          
          {/* Difficulty filter deck */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Difficulty</span>
            <div className="flex flex-wrap gap-1">
              {['All', 'Easy', 'Medium', 'Hard'].map((diff) => (
                <button
                  key={diff}
                  onClick={() => setDifficultyFilter(diff)}
                  className={`text-[10px] font-bold px-2 py-1 rounded-md border transition-all cursor-pointer ${
                    difficultyFilter === diff
                      ? 'bg-indigo-650 text-white border-indigo-600 shadow-sm'
                      : 'bg-slate-850 border-slate-700 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          {/* Categories filter deck */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Topics</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full text-xs p-1.5 rounded-lg border border-slate-755 bg-slate-800 font-medium text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500 border-slate-700"
            >
              <option value="All">All Topics</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Problems list */}
          <div className="space-y-2 pt-2 border-t border-slate-800 max-h-[400px] overflow-y-auto pr-1">
            {filteredChallenges.map((challenge, index) => {
              const solved = solvedProblems.find(p => p.challengeId === challenge.id);
              const isSelected = selectedChallenge.id === challenge.id;
              
              let diffBg = 'bg-amber-950/60 text-amber-400 border border-amber-900/40';
              if (challenge.difficulty === 'Easy') diffBg = 'bg-emerald-950/60 text-emerald-400 border border-emerald-900/40';
              if (challenge.difficulty === 'Hard') diffBg = 'bg-rose-950/60 text-rose-400 border border-rose-900/40';

              return (
                <button
                  key={challenge.id}
                  onClick={() => setSelectedChallenge(challenge)}
                  className={`w-full p-2.5 rounded-xl border text-left transition-all flex items-start gap-2.5 cursor-pointer ${
                    isSelected
                      ? 'border-indigo-500 bg-indigo-950/40 shadow-sm ring-1 ring-indigo-500/30'
                      : 'border-slate-800/40 bg-slate-900/40 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex-shrink-0 mt-1">
                    {solved ? (
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <div className="h-4 w-4 rounded-full border-2 border-slate-700" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-xs text-slate-200 truncate">{challenge.title}</div>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className={`text-[9.5px] font-bold px-1.5 py-0.5 rounded leading-none ${diffBg}`}>
                        {challenge.difficulty}
                      </span>
                      <span className="text-[10px] text-slate-400 truncate">{challenge.category}</span>
                    </div>
                  </div>
                </button>
              );
            })}
            {filteredChallenges.length === 0 && (
              <div className="text-center py-8 text-xs text-slate-500 font-medium">No problems matching criteria.</div>
            )}
          </div>
        </div>

        {/* Center/Right panes: Dual column (Left Description / Chat, Right Code Editor) */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Left Column of Dual Pane: Description or Chat support */}
          <div className="border border-slate-800 rounded-2xl bg-[#1e293b]/70 shadow-sm flex flex-col h-[650px] overflow-hidden">
            {/* Header Tabs */}
            <div className="flex border-b border-slate-800 bg-slate-900/50">
              <button
                onClick={() => setLeftTab('description')}
                className={`flex-1 py-3 text-center text-xs font-bold border-b-2 transition-all cursor-pointer ${
                  leftTab === 'description'
                    ? 'border-indigo-500 text-indigo-400 bg-[#1e293b]/40'
                    : 'border-transparent text-slate-400 hover:text-slate-100 bg-transparent'
                }`}
              >
                Problem Description
              </button>
              <button
                onClick={() => setLeftTab('coach')}
                className={`flex-1 py-3 text-center text-xs font-bold border-b-2 transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  leftTab === 'coach'
                    ? 'border-indigo-500 text-indigo-400 bg-[#1e293b]/40'
                    : 'border-transparent text-slate-400 hover:text-slate-100 bg-transparent'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5 text-indigo-450 text-indigo-400" />
                Ask Head Coach
              </button>
            </div>

            {/* Content pane */}
            <div className="flex-1 overflow-y-auto p-5">
              {leftTab === 'description' ? (
                <div className="space-y-4 animate-fade-in text-sm text-slate-300 leading-relaxed font-normal">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold font-display text-slate-100">{selectedChallenge.title}</h3>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      selectedChallenge.difficulty === 'Easy' ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-900/40' :
                      selectedChallenge.difficulty === 'Medium' ? 'bg-amber-950/60 text-amber-400 border border-amber-900/40' :
                      'bg-rose-950/60 text-rose-400 border border-rose-900/40'
                    }`}>
                      {selectedChallenge.difficulty}
                    </span>
                  </div>

                  <p className="whitespace-pre-line text-xs">{selectedChallenge.description}</p>

                  <div className="space-y-2 pt-4 border-t border-slate-800">
                    <h4 className="font-semibold text-xs text-slate-100 font-bold">Constraints</h4>
                    <ul className="list-disc pl-5 text-xs text-slate-400 space-y-1">
                      {selectedChallenge.constraints.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-slate-800">
                    <h4 className="font-semibold text-xs text-slate-100 font-bold">Example Cases</h4>
                    {selectedChallenge.testCases.map((tc, index) => (
                      <div key={index} className="bg-slate-900/50 p-2.5 rounded-lg border border-slate-850 text-slate-300">
                        <div className="text-[11px] font-mono"><strong className="text-slate-500">Input:</strong> {tc.input}</div>
                        <div className="text-[11px] font-mono mt-1"><strong className="text-slate-500">Output:</strong> {tc.output}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                /* AI Chat pane */
                <div className="flex flex-col h-full justify-between">
                  {/* Messages list */}
                  <div className="space-y-3 overflow-y-auto pr-1 flex-1 max-h-[480px]">
                    {chatHistory.map((msg, index) => (
                      <div
                        key={index}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`p-3 rounded-2xl text-xs max-w-[85%] leading-relaxed ${
                          msg.sender === 'user'
                            ? 'bg-indigo-600 text-white rounded-br-none'
                            : 'bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700/60'
                        }`}>
                          {msg.text}
                        </div>
                      </div>
                    ))}
                    {isCoachLoading && (
                      <div className="flex justify-start">
                        <div className="bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs text-slate-400 flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-indigo-500 animate-ping" />
                          Coach is thinking...
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Input form */}
                  <form onSubmit={handleSendHintQuestion} className="border-t border-slate-800 pt-3 mt-3 flex gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Ask the coach for algorithmic guidance..."
                      className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-250 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:bg-[#111c30]"
                    />
                    <button
                      type="submit"
                      disabled={!chatInput.trim() || isCoachLoading}
                      className="p-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl transition-all cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>

          {/* Right Column of Dual Pane: Code editor and Compiler */}
          <div className="space-y-4 flex flex-col h-[650px] overflow-hidden justify-between">
            {/* Editor Area with toolbar */}
            <div className="flex-1 flex flex-col border border-slate-800 rounded-2xl bg-slate-900 overflow-hidden shadow-sm">
              <div className="flex bg-[#172237] border-b border-slate-800 px-4 py-2 justify-between items-center">
                <div className="flex items-center gap-1.5 text-xs text-slate-205 text-slate-200 font-bold">
                  <Code className="h-4 w-4 text-indigo-400" />
                  Code Workspace
                </div>
                <select
                  value={editorLang}
                  onChange={(e) => setEditorLang(e.target.value)}
                  className="rounded-md border border-slate-700 bg-slate-800 px-2 py-1 text-xs font-bold text-slate-350 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  <option value="typescript">TypeScript</option>
                  <option value="javascript">JavaScript</option>
                  <option value="python">Python</option>
                  <option value="java">Java</option>
                  <option value="go">Go</option>
                  <option value="c#">C#</option>
                  <option value="c++">C++</option>
                  <option value="rust">Rust</option>
                  <option value="vue.js">Vue.js</option>
                  <option value="dart">Dart</option>
                </select>
              </div>

              {/* Monospace editor content */}
              <div className="flex-1 flex font-mono text-xs overflow-hidden leading-5 pt-2">
                {/* Line numbers column */}
                <div className="w-10 text-right pr-2 text-slate-500 border-r border-[#151f32]/60 bg-slate-900/40 select-none py-1 overflow-hidden">
                  {lineNumbers.map((num) => (
                    <div key={num}>{num}</div>
                  ))}
                </div>

                {/* Textarea */}
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  spellCheck={false}
                  className="flex-1 bg-transparent resize-none focus:outline-none border-none p-2 text-slate-100 leading-5"
                  placeholder="// Type your ideal solution logic..."
                  onKeyDown={(e) => {
                    // Support standard tab spacing inside code text area
                    if (e.key === 'Tab') {
                      e.preventDefault();
                      const start = e.currentTarget.selectionStart;
                      const end = e.currentTarget.selectionEnd;
                      setCode(code.substring(0, start) + '    ' + code.substring(end));
                      // move cursor back
                      setTimeout(() => {
                        e.currentTarget.selectionStart = e.currentTarget.selectionEnd = start + 4;
                      }, 0);
                    }
                  }}
                />
              </div>

              {/* Run controls footer */}
              <div className="border-t border-slate-800 px-4 py-3 bg-[#172237] flex justify-between gap-2">
                <button
                  type="button"
                  onClick={handleRunTests}
                  disabled={isCompiling || isReviewLoading}
                  className="flex items-center justify-center gap-1.5 border border-slate-700 hover:bg-slate-800 text-slate-300 hover:text-slate-100 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95 disabled:opacity-50 cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 text-indigo-400" />
                  Run Compiler Tests
                </button>
                <button
                  type="button"
                  onClick={handleReviewCode}
                  disabled={isReviewLoading || isCompiling}
                  className="flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md transition-all active:scale-95 cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {isReviewLoading ? 'Analyzing Code...' : 'Submit Real Review'}
                </button>
              </div>
            </div>

            {/* Terminal logs or Review reports footer bucket */}
            <div className="h-[210px] border border-slate-800 rounded-2xl bg-[#090d16] text-[#c9d1d9] font-mono text-xs overflow-y-auto p-4 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2 border-b border-slate-850 pb-1">
                  Terminal Reports
                </span>
                
                {isCompiling && (
                  <div className="animate-pulse text-indigo-400">Executing simulation tests... wait.</div>
                )}
                
                {!isCompiling && consoleLogs.length > 0 && (
                  <div className="space-y-1">
                    {consoleLogs.map((log, i) => (
                      <div key={i} className="whitespace-pre-line text-[11px] font-mono leading-relaxed">{log}</div>
                    ))}
                  </div>
                )}

                {consoleLogs.length === 0 && !isCompiling && (
                  <div className="text-slate-500 italic text-[11px]">Hit compiler play key to trigger simulated test-runs, or submit code to compile with Gemini review logs...</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Review Feedback overlay report if completed */}
      {reviewResult && (
        <div id="review-overlay-card" className="bg-[#1e293b]/85 border-2 border-indigo-500/20 rounded-2xl shadow-md p-6 max-w-7xl mx-auto space-y-6 animate-fade-in text-slate-200">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-lg font-bold font-display text-slate-100 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-405 text-indigo-400" />
              AI Technical Interview Evaluation Result
            </h3>
            <span className="bg-emerald-950/60 text-emerald-400 font-bold px-3 py-1 text-xs rounded-full border border-emerald-900/40">
              Pass / Approved Solved
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 leading-relaxed text-sm">
            
            {/* Left side: bugs & suggestions */}
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-rose-400 mb-1.5 flex items-center gap-1.5">
                  🛡 Correctness, Bugs & Edge Cases Checked
                </h4>
                <div className="bg-rose-950/20 border border-rose-900/45 text-slate-300 rounded-xl p-3.5 text-xs whitespace-pre-line leading-relaxed font-sans">
                  {reviewResult.bugs || 'No logical defects, boundaries, or runtime exceptions identified. Code demonstrates excellent robustness.'}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-indigo-400 mb-1.5">
                  💡 Suggestions & Language Optimization
                </h4>
                <div className="bg-indigo-950/20 border border-indigo-900/40 text-slate-305 text-slate-300 rounded-xl p-3.5 text-xs whitespace-pre-line leading-relaxed font-sans">
                  {reviewResult.suggestions || 'Algorithms adhere to standard clean practices. No optimization required.'}
                </div>
              </div>
            </div>

            {/* Right side: complexity & ideal solution */}
            <div className="space-y-4">
              
              {/* Big-O */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Estimated Time</div>
                  <div className="text-xl font-bold font-mono text-slate-100 mt-1">{reviewResult.complexity?.time}</div>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Estimated Space</div>
                  <div className="text-xl font-bold font-mono text-slate-100 mt-1">{reviewResult.complexity?.space}</div>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Refactoring Justification</div>
                <p className="text-xs text-slate-400 mt-1 font-sans leading-relaxed">{reviewResult.complexity?.explanation}</p>
              </div>

              {/* Ideal Reference Solution */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400">
                    🏆 Ideal Referencing Solution ({editorLang.toUpperCase()})
                  </h4>
                  <button
                    onClick={() => copyToClipboard(reviewResult.idealSolution)}
                    className="flex items-center gap-1 text-[10px] bg-slate-800 hover:bg-slate-700 border border-slate-700 px-2 py-1 rounded text-slate-300 font-bold transition-all cursor-pointer"
                  >
                    <Copy className="h-3 w-3" />
                    {copiedReview ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <pre className="bg-[#090d16] text-[#c9d1d9] p-4 rounded-xl text-xs font-mono overflow-x-auto max-h-[160px] select-all leading-relax cursor-copy">
                  {reviewResult.idealSolution}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
