// Application constants

export const APP_CONFIG = {
  name: 'MemoMind',
  version: '1.0.0',
  description: 'Smart study companion for effective learning',
  author: 'MemoMind Team'
};

export const ROUTES = {
  HOME: '/',
  NEW_SESSION: '/new-session',
  REVISION: '/revision',
  MCQS: '/revision/mcqs',
  NOTES: '/revision/notes',
  FLASHCARDS: '/revision/flashcards',
  SESSION: '/session/:id',
  QUIZ: '/quiz/:id',
  FLASHCARD_STUDY: '/flashcards/:id/study'
};

export const FILE_UPLOAD = {
  ALLOWED_TYPES: ['.pdf', '.doc', '.docx', '.txt', '.md'],
  MAX_SIZE: 10 * 1024 * 1024, // 10MB
  MAX_SIZE_MB: 10
};

export const SESSION_TYPES = {
  NOTES: 'notes',
  MCQ: 'mcq',
  FLASHCARDS: 'flashcards'
};

export const SESSION_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed'
};

export const DIFFICULTY_LEVELS = {
  EASY: 'easy',
  MEDIUM: 'medium',
  HARD: 'hard'
};

export const QUESTION_TYPES = {
  MULTIPLE_CHOICE: 'multiple_choice',
  TRUE_FALSE: 'true_false',
  FILL_IN_BLANK: 'fill_in_blank'
};

export const API_ENDPOINTS = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:3001/api',
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
    PROFILE: '/auth/profile'
  },
  SESSIONS: {
    BASE: '/sessions',
    CREATE: '/sessions',
    GET_BY_ID: '/sessions/:id',
    UPDATE: '/sessions/:id',
    DELETE: '/sessions/:id',
    GENERATE_CONTENT: '/sessions/:id/generate'
  },
  NOTES: {
    BASE: '/notes',
    GET_BY_ID: '/notes/:id',
    CREATE: '/notes',
    UPDATE: '/notes/:id',
    DELETE: '/notes/:id',
    SEARCH: '/notes/search'
  },
  MCQS: {
    BASE: '/mcqs',
    GET_BY_ID: '/mcqs/:id',
    CREATE: '/mcqs',
    UPDATE: '/mcqs/:id',
    DELETE: '/mcqs/:id',
    SUBMIT_ANSWERS: '/mcqs/:id/submit',
    GET_RESULTS: '/mcqs/:id/results'
  },
  FLASHCARDS: {
    BASE: '/flashcards',
    GET_BY_ID: '/flashcards/:id',
    CREATE: '/flashcards',
    UPDATE: '/flashcards/:id',
    DELETE: '/flashcards/:id',
    ADD_CARD: '/flashcards/:id/cards',
    UPDATE_CARD: '/flashcards/:id/cards/:cardId',
    DELETE_CARD: '/flashcards/:id/cards/:cardId',
    TRACK_SESSION: '/flashcards/:id/sessions',
    GET_PROGRESS: '/flashcards/:id/progress'
  }
};

export const UI_CONSTANTS = {
  SIDEBAR_WIDTH: 280,
  HEADER_HEIGHT: 70,
  ANIMATION_DURATION: 300,
  TOAST_DURATION: 5000,
  DEBOUNCE_DELAY: 500
};

export const COLOR_THEME = {
  PRIMARY: '#957DAD',
  LIGHT_PURPLE: '#E0BBE4',
  DARK_PURPLE: '#6C5B7B',
  ACCENT_YELLOW: '#FFD93D',
  SUCCESS: '#28A745',
  DANGER: '#DC3545',
  WARNING: '#FFC107',
  INFO: '#17A2B8',
  LIGHT: '#F8F9FA',
  DARK: '#343A40'
};

export const BREAKPOINTS = {
  SM: 576,
  MD: 768,
  LG: 992,
  XL: 1200,
  XXL: 1400
};

export const STORAGE_KEYS = {
  USER_TOKEN: 'memomind_user_token',
  USER_DATA: 'memomind_user_data',
  THEME: 'memomind_theme',
  SETTINGS: 'memomind_settings'
};

export const VALIDATION_RULES = {
  EMAIL: {
    PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    MESSAGE: 'Please enter a valid email address'
  },
  PASSWORD: {
    MIN_LENGTH: 8,
    MESSAGE: 'Password must be at least 8 characters long'
  },
  NAME: {
    MIN_LENGTH: 2,
    MAX_LENGTH: 50,
    MESSAGE: 'Name must be between 2 and 50 characters'
  }
};

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  FORBIDDEN: 'Access denied.',
  NOT_FOUND: 'The requested resource was not found.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  FILE_TOO_LARGE: `File size must be less than ${FILE_UPLOAD.MAX_SIZE_MB}MB.`,
  INVALID_FILE_TYPE: 'Invalid file type. Please upload a valid document.',
  UPLOAD_FAILED: 'File upload failed. Please try again.',
  GENERATION_FAILED: 'Content generation failed. Please try again.'
};

export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Successfully logged in!',
  LOGOUT_SUCCESS: 'Successfully logged out!',
  FILE_UPLOADED: 'File uploaded successfully!',
  CONTENT_GENERATED: 'Content generated successfully!',
  NOTE_SAVED: 'Note saved successfully!',
  NOTE_UPDATED: 'Note updated successfully!',
  NOTE_DELETED: 'Note deleted successfully!',
  MCQ_COMPLETED: 'Quiz completed successfully!',
  FLASHCARD_SAVED: 'Flashcard saved successfully!',
  SETTINGS_UPDATED: 'Settings updated successfully!'
};
