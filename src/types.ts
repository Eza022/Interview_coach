/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ExperienceLevel = 'Beginner' | 'Junior' | 'Intermediate' | 'Senior';

export type TargetRole = 
  | 'Frontend' 
  | 'Backend' 
  | 'Full Stack' 
  | 'Mobile' 
  | 'Data Engineering' 
  | 'DevOps';

export interface OnboardingData {
  role: TargetRole;
  language: string;
  experienceLevel: ExperienceLevel;
  onboarded: boolean;
}

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface TestCase {
  input: string;
  output: string;
}

export interface CodingChallenge {
  id: string;
  title: string;
  difficulty: Difficulty;
  category: string;
  description: string;
  constraints: string[];
  starterCode: {
    [key: string]: string;
  };
  testCases: TestCase[];
}

export interface SolvedProblem {
  challengeId: string;
  language: string;
  code: string;
  timestamp: string;
  status: 'solved' | 'needs_work';
  feedback?: string;
  complexity?: {
    time: string;
    space: string;
  };
}

export interface STARSection {
  situation: string;
  task: string;
  action: string;
  result: string;
}

export interface MockMessage {
  id: string;
  sender: 'interviewer' | 'candidate';
  text: string;
  timestamp: string;
}

export interface ScoreCard {
  overallScore: number;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  feedback: string;
}

export interface MockInterviewState {
  active: boolean;
  stage: 'idle' | 'behavioral' | 'technical' | 'coding' | 'scoring';
  messages: MockMessage[];
  timeRemaining: number; // in seconds
  scoreCard?: ScoreCard;
}

export interface StarFeedback {
  score: number;
  feedback: string;
  analysis: {
    situation: string;
    task: string;
    action: string;
    result: string;
  };
  revisedAnswer: string;
}

export interface TheoryQuestion {
  id: string;
  question: string;
  category: string;
  userAnswer?: string;
  feedback?: {
    score: number; // 0-100
    gaps: string[];
    improvements: string[];
    goldenAnswer: string;
  };
}
