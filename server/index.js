import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  generateJson,
  generateText,
  getModelName,
  isAiConfigured,
  MissingApiKeyError,
} from './gemini.js';
import {
  CHAT_SYSTEM_PROMPT,
  EXPLAIN_SYSTEM_PROMPT,
  FLASHCARDS_SYSTEM_PROMPT,
  NOTES_SYSTEM_PROMPT,
  QUIZ_SYSTEM_PROMPT,
} from './prompts.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.resolve(__dirname, '../dist');

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

function handleApiError(res, err) {
  if (err instanceof MissingApiKeyError || err?.code === 'API_KEY_MISSING') {
    return res.status(503).json({
      code: 'API_KEY_MISSING',
      error: err.message,
    });
  }

  const rawMessage = err?.message || 'Unexpected server error.';
  console.error('[PharmaAI API Error]', rawMessage);

  const lower = rawMessage.toLowerCase();
  if (lower.includes('api key not valid') || lower.includes('api_key_invalid') || lower.includes('401')) {
    return res.status(401).json({
      code: 'API_KEY_INVALID',
      error: 'Your GEMINI_API_KEY appears invalid. Double-check the key in your .env file and restart.',
    });
  }

  if (lower.includes('quota') || lower.includes('rate limit') || lower.includes('429')) {
    return res.status(429).json({
      code: 'RATE_LIMITED',
      error: 'AI quota or rate limit reached right now. Wait a moment and try again.',
    });
  }

  return res.status(500).json({
    code: 'AI_ERROR',
    error: 'Unable to reach Gemini AI right now. Check your internet connection or API key and retry.',
  });
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    aiConfigured: isAiConfigured(),
    model: getModelName(),
  });
});

app.post('/api/chat', async (req, res) => {
  try {
    const incoming = Array.isArray(req.body?.messages) ? req.body.messages : [];
    const singlePrompt = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    let contents;
    if (incoming.length > 0) {
      contents = incoming
        .slice(-16)
        .filter((m) => m && typeof m.content === 'string' && m.content.trim())
        .map((m) => ({
          role: m.role === 'assistant' || m.role === 'model' ? 'model' : 'user',
          parts: [{ text: m.content.trim() }],
        }));
    } else if (singlePrompt) {
      contents = singlePrompt;
    }

    if (!contents || (Array.isArray(contents) && contents.length === 0)) {
      return res.status(400).json({ error: 'Please enter a pharmacy question to ask PharmaAI.' });
    }

    const { text, model } = await generateText({
      systemInstruction: CHAT_SYSTEM_PROMPT,
      contents,
      temperature: 0.45,
    });

    res.json({ reply: text, model });
  } catch (err) {
    handleApiError(res, err);
  }
});

app.post('/api/notes', async (req, res) => {
  try {
    const input = typeof req.body?.input === 'string' ? req.body.input.trim() : '';
    const style = typeof req.body?.style === 'string' ? req.body.style.trim() : 'Exam Revision';

    if (!input || input.length < 3) {
      return res.status(400).json({ error: 'Please paste notes or type a pharmacy topic first.' });
    }

    const prompt = `Study style requested: ${style}

Student input (topic or raw paragraph):
${input}

Generate clear, structured B.Pharmacy smart notes following the required sections.`;

    const { text, model } = await generateText({
      systemInstruction: NOTES_SYSTEM_PROMPT,
      contents: prompt,
      temperature: 0.35,
    });

    const titleCandidate = input.split('\n')[0].replace(/[#*`]/g, '').trim();
    const title = titleCandidate.length > 60 ? `${titleCandidate.slice(0, 57)}...` : titleCandidate;

    res.json({ notes: text, title: title || 'Smart Study Notes', model });
  } catch (err) {
    handleApiError(res, err);
  }
});

app.post('/api/quiz', async (req, res) => {
  try {
    const subject = typeof req.body?.subject === 'string' ? req.body.subject.trim() : 'Mixed';
    const difficulty =
      typeof req.body?.difficulty === 'string' ? req.body.difficulty.trim() : 'Medium';
    const requestedCount = Number(req.body?.count);
    const count = Number.isFinite(requestedCount)
      ? Math.min(Math.max(Math.round(requestedCount), 3), 15)
      : 5;

    const prompt = `Generate exactly ${count} multiple-choice questions for B.Pharmacy students.
Subject: ${subject}
Difficulty: ${difficulty}
Ensure variety across subtopics and clear, student-friendly explanations.`;

    const { data, model } = await generateJson({
      systemInstruction: QUIZ_SYSTEM_PROMPT,
      prompt,
      temperature: 0.5,
    });

    const questions = Array.isArray(data?.questions) ? data.questions : [];
    const sanitized = questions
      .filter(
        (q) =>
          q &&
          typeof q.question === 'string' &&
          Array.isArray(q.options) &&
          q.options.length === 4
      )
      .slice(0, count)
      .map((q, idx) => ({
        id: `q-${idx + 1}`,
        question: q.question.trim(),
        options: q.options.map((opt) => String(opt).trim()),
        correctIndex:
          Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex <= 3
            ? q.correctIndex
            : 0,
        explanation:
          typeof q.explanation === 'string' && q.explanation.trim()
            ? q.explanation.trim()
            : 'Review this concept in your textbook or Indian Pharmacopoeia.',
        topic:
          typeof q.topic === 'string' && q.topic.trim() ? q.topic.trim() : subject,
      }));

    if (sanitized.length === 0) {
      throw new Error('The AI did not return valid quiz questions. Please try again.');
    }

    res.json({ subject, difficulty, questions: sanitized, model });
  } catch (err) {
    handleApiError(res, err);
  }
});

app.post('/api/flashcards', async (req, res) => {
  try {
    const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim() : '';
    const category =
      typeof req.body?.category === 'string' ? req.body.category.trim() : 'Custom Topic';
    const requestedCount = Number(req.body?.count);
    const count = Number.isFinite(requestedCount)
      ? Math.min(Math.max(Math.round(requestedCount), 3), 12)
      : 6;

    if (!topic) {
      return res.status(400).json({ error: 'Please enter a topic to generate flashcards.' });
    }

    const prompt = `Create exactly ${count} high-yield B.Pharmacy flashcards.
Topic: ${topic}
Category: ${category}
Make front prompts crisp and answers concise enough for rapid active recall.`;

    const { data, model } = await generateJson({
      systemInstruction: FLASHCARDS_SYSTEM_PROMPT,
      prompt,
      temperature: 0.45,
    });

    const cards = Array.isArray(data?.cards) ? data.cards : [];
    const sanitized = cards
      .filter((c) => c && typeof c.front === 'string' && typeof c.back === 'string')
      .slice(0, count)
      .map((c, idx) => ({
        id: `ai-${Date.now()}-${idx}`,
        category,
        front: c.front.trim(),
        back: c.back.trim(),
        hint: typeof c.hint === 'string' ? c.hint.trim() : '',
        isAiGenerated: true,
      }));

    if (sanitized.length === 0) {
      throw new Error('The AI did not return valid flashcards. Please try again.');
    }

    res.json({ topic, category, cards: sanitized, model });
  } catch (err) {
    handleApiError(res, err);
  }
});

app.post('/api/explain', async (req, res) => {
  try {
    const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim() : '';
    const contextType =
      typeof req.body?.contextType === 'string' ? req.body.contextType.trim() : 'pharmacy';
    const customPrompt =
      typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';

    if (!topic && !customPrompt) {
      return res.status(400).json({ error: 'Please provide a term, drug, or plant to explain.' });
    }

    const contextInstructions = {
      drug: `Provide a deeper academic study breakdown for the drug "${topic}" covering: Mechanism of Action (step-by-step), Key Pharmacokinetics (ADME highlights), Major Drug Interactions, Important Exam/Viva Pearls, and standard reference reminder (IP/USP/BP/Goodman & Gilman). Do NOT give personal dosing advice.`,
      plant: `Answer this B.Pharmacy pharmacognosy question about "${topic}": ${customPrompt || 'Give a concise exam overview including key chemical tests, adulterants, and medicinal uses.'}`,
      term: `Explain the pharmacy/medical term or abbreviation "${topic}" simply for a first-year B.Pharmacy student. Include: Plain-language meaning, Why it matters in pharmacy, One clear textbook example, and a quick memory tip.`,
    };

    const prompt =
      contextInstructions[contextType] ||
      customPrompt ||
      `Explain "${topic}" simply for a B.Pharmacy student.`;

    const { text, model } = await generateText({
      systemInstruction: EXPLAIN_SYSTEM_PROMPT,
      contents: prompt,
      temperature: 0.4,
    });

    res.json({ explanation: text, model });
  } catch (err) {
    handleApiError(res, err);
  }
});

if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  const status = isAiConfigured()
    ? `Gemini AI connected (${getModelName()})`
    : 'GEMINI_API_KEY not set yet (offline datasets still work; add key to .env to enable AI)';
  console.log(`PharmaAI API server listening on http://localhost:${PORT}`);
  console.log(`Status: ${status}`);
});
