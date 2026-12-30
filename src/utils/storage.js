/**
 * Modular localStorage adapter for PharmaAI.
 * All persistence flows through this module so Supabase or Firebase
 * can be plugged in later with minimal changes to UI components.
 */

const KEYS = {
  USER: 'pharmaai_demo_user',
  NOTES: 'pharmaai_saved_notes',
  MASTERED_CARDS: 'pharmaai_mastered_flashcards',
  CUSTOM_CARDS: 'pharmaai_custom_flashcards',
  QUIZ_HISTORY: 'pharmaai_quiz_history',
  CHAT_HISTORY: 'pharmaai_chat_history',
  CONTACT_MESSAGES: 'pharmaai_contact_messages',
};

function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export const storage = {
  // Demo Auth
  getUser: () => readJson(KEYS.USER, null),
  setUser: (user) => writeJson(KEYS.USER, user),
  clearUser: () => {
    try {
      window.localStorage.removeItem(KEYS.USER);
    } catch {
      // no-op
    }
  },

  // Smart Notes
  getNotes: () => readJson(KEYS.NOTES, []),
  saveNotes: (notes) => writeJson(KEYS.NOTES, notes),

  // Flashcards
  getMasteredCards: () => readJson(KEYS.MASTERED_CARDS, []),
  saveMasteredCards: (ids) => writeJson(KEYS.MASTERED_CARDS, ids),
  getCustomCards: () => readJson(KEYS.CUSTOM_CARDS, []),
  saveCustomCards: (cards) => writeJson(KEYS.CUSTOM_CARDS, cards),

  // Quiz History
  getQuizHistory: () => readJson(KEYS.QUIZ_HISTORY, []),
  saveQuizHistory: (history) => writeJson(KEYS.QUIZ_HISTORY, history),

  // AI Chat History
  getChatHistory: () => readJson(KEYS.CHAT_HISTORY, []),
  saveChatHistory: (messages) => writeJson(KEYS.CHAT_HISTORY, messages),

  // Contact Messages (demo local log)
  getContactMessages: () => readJson(KEYS.CONTACT_MESSAGES, []),
  saveContactMessages: (messages) => writeJson(KEYS.CONTACT_MESSAGES, messages),
};
