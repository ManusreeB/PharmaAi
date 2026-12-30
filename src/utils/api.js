export class ApiError extends Error {
  constructor(message, { code = 'API_ERROR', status = 500 } = {}) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
  }
}

async function request(url, options = {}) {
  let response;
  try {
    response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch {
    throw new ApiError(
      'Cannot reach the PharmaAI backend server. Make sure you started the app with "npm run dev".',
      { code: 'NETWORK_ERROR', status: 0 }
    );
  }

  let data = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    throw new ApiError(
      data.error || `Request failed with status ${response.status}.`,
      { code: data.code || 'API_ERROR', status: response.status }
    );
  }

  return data;
}

export function fetchHealth() {
  return request('/api/health');
}

export function sendChat(messages) {
  return request('/api/chat', {
    method: 'POST',
    body: JSON.stringify({ messages }),
  });
}

export function generateSmartNotes(input, style = 'Exam Revision') {
  return request('/api/notes', {
    method: 'POST',
    body: JSON.stringify({ input, style }),
  });
}

export function generateQuiz({ subject, difficulty, count }) {
  return request('/api/quiz', {
    method: 'POST',
    body: JSON.stringify({ subject, difficulty, count }),
  });
}

export function generateFlashcards({ topic, category, count }) {
  return request('/api/flashcards', {
    method: 'POST',
    body: JSON.stringify({ topic, category, count }),
  });
}

export function explainConcept({ topic, contextType, prompt }) {
  return request('/api/explain', {
    method: 'POST',
    body: JSON.stringify({ topic, contextType, prompt }),
  });
}
