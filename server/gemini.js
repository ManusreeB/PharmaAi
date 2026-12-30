import { GoogleGenAI } from '@google/genai';

const PLACEHOLDER_VALUES = new Set([
  '',
  'your_gemini_api_key_here',
  'your_actual_gemini_api_key_here',
  'your_api_key_here',
  'PASTE_YOUR_KEY_HERE',
]);

export function getApiKey() {
  const raw = (process.env.GEMINI_API_KEY || process.env.AI_API_KEY || '').trim();
  if (!raw || PLACEHOLDER_VALUES.has(raw)) {
    return null;
  }
  return raw;
}

export function getModelName() {
  return (process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite').trim() || 'gemini-3.5-flash-lite';
}

export function isAiConfigured() {
  return Boolean(getApiKey());
}

export class MissingApiKeyError extends Error {
  constructor() {
    super(
      'GEMINI_API_KEY is not configured yet. Add your key in the .env file at the project root and restart the server.'
    );
    this.name = 'MissingApiKeyError';
    this.statusCode = 503;
    this.code = 'API_KEY_MISSING';
  }
}

function getClient() {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new MissingApiKeyError();
  }
  return new GoogleGenAI({ apiKey });
}

export async function generateText({ systemInstruction, contents, temperature = 0.4 }) {
  const ai = getClient();
  const model = getModelName();

  const response = await ai.models.generateContent({
    model,
    contents,
    config: {
      systemInstruction,
      temperature,
    },
  });

  const text = typeof response.text === 'string' ? response.text.trim() : '';
  if (!text) {
    throw new Error('The AI returned an empty response. Please try rephrasing your prompt.');
  }

  return { text, model };
}

export async function generateJson({ systemInstruction, prompt, temperature = 0.4 }) {
  const ai = getClient();
  const model = getModelName();

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction,
      temperature,
      responseMimeType: 'application/json',
    },
  });

  const rawText = typeof response.text === 'string' ? response.text.trim() : '';
  if (!rawText) {
    throw new Error('The AI returned an empty JSON response. Please try again.');
  }

  const cleaned = rawText
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  try {
    return { data: JSON.parse(cleaned), model };
  } catch {
    throw new Error('Could not parse structured data from the AI response. Please try again.');
  }
}
