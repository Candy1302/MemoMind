// Dummy data for MemoMind application
// TODO: Replace with real API calls once backend is ready

export const userData = {
  id: 1,
  name: "Bob",
  email: "bob@example.com",
  avatar: null,
  createdAt: "2024-01-15T10:30:00Z"
};

export const navigationItems = [
  {
    id: 1,
    label: "New session",
    path: "/new-session",
    icon: "plus-circle",
    isActive: true
  },
  {
    id: 2,
    label: "Revision",
    path: "/revision",
    icon: "book",
    isActive: false,
    children: [
      {
        id: 3,
        label: "MCQs",
        path: "/revision/mcqs",
        icon: "question-circle"
      },
      {
        id: 4,
        label: "Notes",
        path: "/revision/notes",
        icon: "file-text"
      },
      {
        id: 5,
        label: "Flash Cards",
        path: "/revision/flashcards",
        icon: "layers"
      }
    ]
  }
];

export const sessionData = {
  currentSession: {
    id: "session_001",
    type: "notes",
    status: "generating",
    progress: 75,
    content: "generating notes..................",
    createdAt: new Date().toISOString()
  },
  recentSessions: [
    {
      id: "session_002",
      type: "mcq",
      title: "Biology Chapter 1",
      createdAt: "2024-01-20T14:30:00Z",
      progress: 100
    },
    {
      id: "session_003",
      type: "flashcards",
      title: "Chemistry Elements",
      createdAt: "2024-01-19T16:45:00Z",
      progress: 60
    }
  ]
};

export const notesData = [
  {
    id: 1,
    title: "Biology Notes - Cell Structure",
    content: "Cell structure is the fundamental concept in biology...",
    createdAt: "2024-01-20T10:00:00Z",
    updatedAt: "2024-01-20T10:00:00Z",
    tags: ["biology", "cell", "structure"]
  },
  {
    id: 2,
    title: "Chemistry Notes - Periodic Table",
    content: "The periodic table is a tabular arrangement of chemical elements...",
    createdAt: "2024-01-19T14:30:00Z",
    updatedAt: "2024-01-19T14:30:00Z",
    tags: ["chemistry", "periodic", "elements"]
  },
  {
    id: 3,
    title: "Physics Notes - Newton's Laws",
    content: "Newton's laws of motion are three physical laws that form the foundation...",
    createdAt: "2024-01-18T09:15:00Z",
    updatedAt: "2024-01-18T09:15:00Z",
    tags: ["physics", "newton", "laws"]
  },
  {
    id: 4,
    title: "Mathematics Notes - Calculus",
    content: "Calculus is a branch of mathematics that studies rates of change...",
    createdAt: "2024-01-17T16:20:00Z",
    updatedAt: "2024-01-17T16:20:00Z",
    tags: ["mathematics", "calculus", "derivatives"]
  }
];

export const mcqData = [
  {
    id: 1,
    title: "Biology Chapter 1 Quiz",
    questions: [
      {
        id: 1,
        question: "What is the basic unit of life?",
        options: [
          { id: "A", text: "Tissue", isCorrect: false },
          { id: "B", text: "Cell", isCorrect: true },
          { id: "C", text: "Organ", isCorrect: false },
          { id: "D", text: "Organism", isCorrect: false }
        ],
        explanation: "The cell is the basic structural and functional unit of all living organisms."
      },
      {
        id: 2,
        question: "Which organelle is responsible for protein synthesis?",
        options: [
          { id: "A", text: "Mitochondria", isCorrect: false },
          { id: "B", text: "Nucleus", isCorrect: false },
          { id: "C", text: "Ribosome", isCorrect: true },
          { id: "D", text: "Golgi Apparatus", isCorrect: false }
        ],
        explanation: "Ribosomes are the cellular structures responsible for protein synthesis."
      }
    ],
    createdAt: "2024-01-20T14:30:00Z",
    totalQuestions: 2
  },
  {
    id: 2,
    title: "Chemistry Elements Quiz",
    questions: [
      {
        id: 1,
        question: "What is the chemical symbol for Gold?",
        options: [
          { id: "A", text: "Go", isCorrect: false },
          { id: "B", text: "Gd", isCorrect: false },
          { id: "C", text: "Au", isCorrect: true },
          { id: "D", text: "Ag", isCorrect: false }
        ],
        explanation: "Au is the chemical symbol for Gold, derived from the Latin word 'aurum'."
      }
    ],
    createdAt: "2024-01-19T16:45:00Z",
    totalQuestions: 1
  }
];

export const flashcardData = [
  {
    id: 1,
    title: "Biology Terms",
    cards: [
      {
        id: 1,
        front: "What is photosynthesis?",
        back: "Photosynthesis is the process by which plants convert light energy into chemical energy, producing glucose and oxygen."
      },
      {
        id: 2,
        front: "Define mitosis",
        back: "Mitosis is the process of cell division that results in two genetically identical daughter cells."
      },
      {
        id: 3,
        front: "What is DNA?",
        back: "DNA (Deoxyribonucleic acid) is the hereditary material in humans and almost all other organisms."
      }
    ],
    createdAt: "2024-01-19T16:45:00Z",
    totalCards: 3
  },
  {
    id: 2,
    title: "Chemistry Elements",
    cards: [
      {
        id: 1,
        front: "What is the atomic number of Hydrogen?",
        back: "The atomic number of Hydrogen is 1, making it the first element in the periodic table."
      },
      {
        id: 2,
        front: "What is the symbol for Sodium?",
        back: "The chemical symbol for Sodium is Na, derived from the Latin word 'natrium'."
      }
    ],
    createdAt: "2024-01-18T12:20:00Z",
    totalCards: 2
  }
];

export const currentQuizSession = {
  id: "quiz_session_001",
  quizId: 1,
  currentQuestionIndex: 0,
  answers: {},
  score: 0,
  totalQuestions: 2,
  timeSpent: 0,
  status: "in_progress"
};

export const currentFlashcardSession = {
  id: "flashcard_session_001",
  flashcardSetId: 1,
  currentCardIndex: 0,
  totalCards: 3,
  correctAnswers: 0,
  incorrectAnswers: 0,
  status: "in_progress"
};

export const chatMessages = [
  {
    id: 1,
    type: "system",
    content: "generating notes..................",
    timestamp: new Date().toISOString(),
    isTyping: true
  }
];

export const uploadData = {
  allowedTypes: ['.pdf', '.doc', '.docx', '.txt', '.md'],
  maxSize: 10 * 1024 * 1024, // 10MB
  currentUpload: null
};
