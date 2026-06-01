/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini AI client to prevent startup crash if API key is missing
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('WARNING: GEMINI_API_KEY is not defined in environment variables. Gemini calls will fail.');
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || 'MOCK_KEY',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// ==========================================
// API ENDPOINTS FOR INTERVIEW PREPARATION
// ==========================================

// 1. Coding Challenge - Get Hint
app.post('/api/coach/hint', async (req, res) => {
  try {
    const { problemTitle, problemDescription, code, language, experienceLevel } = req.body;
    const ai = getAiClient();

    const prompt = `You are an expert supportive human-like software development interview coach.
The candidate is working on the coding problem "${problemTitle}".
Problem Description:
${problemDescription}

The candidate is writing in "${language}" for a "${experienceLevel}" level role.
So far, their code is:
\`\`\`${language}
${code || '// No code written yet'}
\`\`\`

Provide a constructive, brief guiding hint (max 3-4 sentences). 
Rules:
- DO NOT provide the full solution code.
- Guide the candidate's understanding of the algorithm, data structure, or edge case.
- Encourage problem solving by asking a guiding question.
- Return the hint in simple plaintext format (under the "hint" key).`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            hint: { type: Type.STRING, description: 'Guiding hints and supportive questions for the user.' },
          },
          required: ['hint'],
        },
      },
    });

    const data = JSON.parse(response.text || '{}');
    res.json(data);
  } catch (error: any) {
    console.error('Error in hint endpoint:', error);
    res.status(500).json({ error: error.message || 'Failed to generate hint.' });
  }
});

// 2. Coding Challenge - Code Review & Evaluation
app.post('/api/coach/review', async (req, res) => {
  try {
    const { problemTitle, problemDescription, code, language, experienceLevel, role } = req.body;
    const ai = getAiClient();

    const prompt = `You are an expert technical interviewer conducting a code review.
Candidate details:
- Targeted Role: ${role || 'Software Engineer'}
- Language option chosen: ${language}
- Target experience tier: ${experienceLevel || 'Intermediate'}

Problem Details:
- Title: ${problemTitle}
- Description: ${problemDescription}

Their Submitted Code:
\`\`\`${language}
${code}
\`\`\`

Review the candidate's code. You must analyze:
1. Correctness, bugs, edge cases, and missing boundaries.
2. Formulate realistic Time complexity (O-notation) and Space complexity (O-notation) with a clear explanation of elements.
3. Suggest 2-3 specific readability or algorithmic optimizations.
4. Construct an ideal reference solution in ${language} implementing the optimal approach.

Return the response strictly as a JSON object matching this structure:
{
  "bugs": "Identify bugs, logical issues, or unhandled edge cases as bullet points.",
  "complexity": {
    "time": "e.g. O(N)",
    "space": "e.g. O(1)",
    "explanation": "Brief reasoning for both complexities limit."
  },
  "suggestions": "Suggestions on performance, language idioms, readability as bullet points.",
  "idealSolution": "The code block containing only the pristine ideal solution in ${language}."
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            bugs: { type: Type.STRING },
            complexity: {
              type: Type.OBJECT,
              properties: {
                time: { type: Type.STRING },
                space: { type: Type.STRING },
                explanation: { type: Type.STRING },
              },
              required: ['time', 'space', 'explanation'],
            },
            suggestions: { type: Type.STRING },
            idealSolution: { type: Type.STRING },
          },
          required: ['bugs', 'complexity', 'suggestions', 'idealSolution'],
        },
      },
    });

    const data = JSON.parse(response.text || '{}');
    res.json(data);
  } catch (error: any) {
    console.error('Error in review endpoint:', error);
    res.status(500).json({ error: error.message || 'Failed to review code.' });
  }
});

// 3. Simulated Interactive Interview Message
app.post('/api/coach/interview/chat', async (req, res) => {
  try {
    const { role, language, experienceLevel, stage, messages } = req.body;
    const ai = getAiClient();

    // Reconstruct conversation history
    const historyText = messages
      .slice(-10) // last 10 messages for context
      .map((m: any) => `${m.sender === 'interviewer' ? 'Interviewer' : 'Candidate'}: ${m.text}`)
      .join('\n');

    const prompt = `You are a Senior Technical Interviewer at a top-tier tech company. You are conducting a mock developer interview.
Candidate Profile:
- Target Role: ${role}
- Experience level: ${experienceLevel}
- Preferred language: ${language}
- Current Assessment Stage: ${stage} (Behavioral, Technical/Theoretical, Coding/Systems, or Reviewing)

GUIDELINES:
- Act exactly like a real interviewer: supportive but firm, structured, probing, and intellectually challenging.
- Do NOT output all questions at once. Present only ONE direct, elegant question or response at a time.
- If the stage is behavioral, ask standard behavioral questions (e.g. "Tell me about yourself", "Describe a conflict you resolved") and ask probing follow-up questions about actions taken or results.
- If the stage is technical, pose deep conceptual checks (e.g., concurrency, systems design, caching, data structures) relative to their role.
- If the stage is coding, provide a coding challenge based on their background (like trees, heaps, search, string manipulation), ask them to explain their logic before writing code, and offer feedback once they describe their answer.
- Keep responses natural, concise, conversational, and aligned to a top company interviewer style.

Recent Chat Logs:
${historyText}

Deliver the interviewer's next response under the 'reply' JSON field.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: { type: Type.STRING, description: 'Interviewer reaction, question, or diagnostic feedback' },
          },
          required: ['reply'],
        },
      },
    });

    const data = JSON.parse(response.text || '{}');
    res.json(data);
  } catch (error: any) {
    console.error('Error in interview chat endpoint:', error);
    res.status(500).json({ error: error.message || 'Failed to advance interview conversation.' });
  }
});

// 4. Mock Interview Session scoring & dashboard report
app.post('/api/coach/interview/score', async (req, res) => {
  try {
    const { role, experienceLevel, messages } = req.body;
    const ai = getAiClient();

    const historyText = messages
      .map((m: any) => `${m.sender === 'interviewer' ? 'Interviewer' : 'Candidate'}: ${m.text}`)
      .join('\n');

    const prompt = `You are an expert technical recruiter and Engineering Lead analyzing an entire software engineer candidate mock interview transcript.
Candidate profile: ${experienceLevel} ${role}

Here is the full interview transcript:
---
${historyText}
---

Perform a professional evaluation of the candidate's performance across the entire interview. Grade their communication, coding style explanations, behavioral structuring, and technical depth. Score them from 0 to 100.

Return the finalized evaluation strictly as a JSON object of this format:
{
  "overallScore": number (0 to 100),
  "strengths": ["list 2-3 specific highlight strengths observed"],
  "weaknesses": ["list 2-3 development areas or concepts they stumbled on"],
  "recommendations": ["provide 3 critical suggestions to boost their chances in real interviews"],
  "feedback": "Write a 3-4 sentence comprehensive, professional, encouraging summary evaluation."
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallScore: { type: Type.INTEGER },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
            feedback: { type: Type.STRING },
          },
          required: ['overallScore', 'strengths', 'weaknesses', 'recommendations', 'feedback'],
        },
      },
    });

    const data = JSON.parse(response.text || '{}');
    res.json(data);
  } catch (error: any) {
    console.error('Error in interview score endpoint:', error);
    res.status(500).json({ error: error.message || 'Failed to complete interview evaluation.' });
  }
});

// 5. Behavioral Advisor - STAR Evaluation
app.post('/api/coach/behavioral/analyze', async (req, res) => {
  try {
    const { question, responseText } = req.body;
    const ai = getAiClient();

    const prompt = `You are an advanced interview advisor helping developers rehearse behavioral answers.
Question asked: "${question}"
Candidate Answer submitted:
"${responseText}"

Evaluate this response with strong attention to the STAR method:
- S: Situation (What was the context?)
- T: Task (What was the goal/challenge?)
- A: Action (Exactly what did the candidate do physically & technically?)
- R: Result (What was the quantifiable outcome / learnings?)

Score their answer out of 100 on structure, detail, and delivery.
Provide structured feedback. Map exactly what they covered or missed under each letter (S, T, A, R).
Write a professional, highly polished "Golden STAR Solution" based on their original story, showing how they could frame it beautifully with metrics, clear responsibilities, and clear impact.

Return standard JSON:
{
  "score": number,
  "feedback": "General feedback of the tone, technical density and metrics used.",
  "analysis": {
    "situation": "Commentary on their setting of Situation context (or state if missing/weak).",
    "task": "Commentary on their clear definition of the Task goals.",
    "action": "Commentary on whether they focused on THEIR own actions (e.g. avoided saying 'we' constantly).",
    "result": "Commentary on whether they provided measurable business or technical results."
  },
  "revisedAnswer": "The re-written high-impact STAR response."
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.INTEGER },
            feedback: { type: Type.STRING },
            analysis: {
              type: Type.OBJECT,
              properties: {
                situation: { type: Type.STRING },
                task: { type: Type.STRING },
                action: { type: Type.STRING },
                result: { type: Type.STRING },
              },
              required: ['situation', 'task', 'action', 'result'],
            },
            revisedAnswer: { type: Type.STRING },
          },
          required: ['score', 'feedback', 'analysis', 'revisedAnswer'],
        },
      },
    });

    const data = JSON.parse(response.text || '{}');
    res.json(data);
  } catch (error: any) {
    console.error('Error in behavioral analysis endpoint:', error);
    res.status(500).json({ error: error.message || 'Failed to analyze behavioral response.' });
  }
});

// 6. Generate Technical Theory Question
app.post('/api/coach/theory/ask', async (req, res) => {
  try {
    const { role, experienceLevel, language } = req.body;
    const ai = getAiClient();

    const prompt = `You are a technical interviewer drafting a precise interview core concept or system design question.
Create ONE high-yield conceptual question tailored for a "${experienceLevel}" level "${role}" who selects "${language}" as their main stack.
Focus topics can include:
- Frontend: Virtual DOM, layout painting, asynchronous components, state management tradeoffs, security, web vitals.
- Backend/Full Stack: API designs, microservices, concurrency models, database serialization, transaction levels, distributed caching, indexes, horizontal scaling, system design trade-offs.
- DevOps / Data Engineering: Pipelines, containers, orchestration, schema normalizations, storage tiering.

Return a JSON with the question structure:
{
  "id": "string (unique code)",
  "question": "A challenging but clear interview question.",
  "category": "Topic designation (e.g. System Design / Memory Management)"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            question: { type: Type.STRING },
            category: { type: Type.STRING },
          },
          required: ['id', 'question', 'category'],
        },
      },
    });

    const data = JSON.parse(response.text || '{}');
    res.json(data);
  } catch (error: any) {
    console.error('Error in theory ask endpoint:', error);
    res.status(500).json({ error: error.message || 'Failed to generate question.' });
  }
});

// 7. Grade Technical Theory Response
app.post('/api/coach/theory/grade', async (req, res) => {
  try {
    const { question, userAnswer, role, experienceLevel, language } = req.body;
    const ai = getAiClient();

    const prompt = `You are an expert interviewer scoring a candidate's answer to a theoretical or system design question.
Profile: ${experienceLevel} ${role}
Main language: ${language}

Question asked: "${question}"
Candidate userAnswer: "${userAnswer}"

Grade this response. You MUST output:
1. A numerical score (0 to 100) reflecting depth, technical terms correctly applied, and completeness.
2. Gap analysis: 2-3 technical components or architectural tradeoffs they missed.
3. Specific improvements: 2-3 direct recommendations to refine their argument.
4. Golden answer: The comprehensive, industry-standard exemplary answer that covers optimal engineering trade-offs.

Return as JSON:
{
  "score": number (0 to 100),
  "gaps": ["gap 1", "gap 2"],
  "improvements": ["improvement 1", "improvement 2"],
  "goldenAnswer": "Exemplary answer explanation"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.INTEGER },
            gaps: { type: Type.ARRAY, items: { type: Type.STRING } },
            improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
            goldenAnswer: { type: Type.STRING },
          },
          required: ['score', 'gaps', 'improvements', 'goldenAnswer'],
        },
      },
    });

    const data = JSON.parse(response.text || '{}');
    res.json(data);
  } catch (error: any) {
    console.error('Error in theory grade endpoint:', error);
    res.status(500).json({ error: error.message || 'Failed to grade theory response.' });
  }
});

// ==========================================
// STATIC ASSETS & VITE SERVING LIFECYCLE
// ==========================================

async function setupServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server starting on port ${PORT}`);
  });
}

setupServer();
