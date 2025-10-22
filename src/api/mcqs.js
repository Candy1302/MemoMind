// MCQs API functions
// TODO: Replace with real API calls once backend is ready

export const mcqsAPI = {
  // Get all MCQ sets
  getMCQSets: async () => {
    // TODO: Replace with real API call once backend is ready
    console.log('Get MCQ sets API call');
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          mcqSets: [
            {
              id: 1,
              title: "Biology Chapter 1 Quiz",
              description: "Multiple choice questions about cell structure and function",
              totalQuestions: 15,
              difficulty: "medium",
              createdAt: "2024-01-20T14:30:00Z",
              updatedAt: "2024-01-20T14:30:00Z"
            },
            {
              id: 2,
              title: "Chemistry Elements Quiz",
              description: "Test your knowledge of chemical elements and their properties",
              totalQuestions: 10,
              difficulty: "easy",
              createdAt: "2024-01-19T16:45:00Z",
              updatedAt: "2024-01-19T16:45:00Z"
            }
          ]
        });
      }, 500);
    });
  },

  // Get MCQ set by ID
  getMCQSet: async (mcqId) => {
    // TODO: Replace with real API call once backend is ready
    console.log('Get MCQ set API call:', mcqId);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          mcqSet: {
            id: mcqId,
            title: "Biology Chapter 1 Quiz",
            description: "Multiple choice questions about cell structure and function",
            totalQuestions: 15,
            difficulty: "medium",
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
            updatedAt: "2024-01-20T14:30:00Z"
          }
        });
      }, 500);
    });
  },

  // Create new MCQ set
  createMCQSet: async (mcqData) => {
    // TODO: Replace with real API call once backend is ready
    console.log('Create MCQ set API call:', mcqData);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          mcqSet: {
            id: Date.now(),
            ...mcqData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
        });
      }, 1000);
    });
  },

  // Update MCQ set
  updateMCQSet: async (mcqId, updates) => {
    // TODO: Replace with real API call once backend is ready
    console.log('Update MCQ set API call:', { mcqId, updates });
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          mcqSet: {
            id: mcqId,
            ...updates,
            updatedAt: new Date().toISOString()
          }
        });
      }, 1000);
    });
  },

  // Delete MCQ set
  deleteMCQSet: async (mcqId) => {
    // TODO: Replace with real API call once backend is ready
    console.log('Delete MCQ set API call:', mcqId);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 500);
    });
  },

  // Submit MCQ answers
  submitMCQAnswers: async (mcqId, answers) => {
    // TODO: Replace with real API call once backend is ready
    console.log('Submit MCQ answers API call:', { mcqId, answers });
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          result: {
            score: 85,
            totalQuestions: 15,
            correctAnswers: 13,
            incorrectAnswers: 2,
            percentage: 86.67,
            timeSpent: 1200, // in seconds
            completedAt: new Date().toISOString()
          }
        });
      }, 1000);
    });
  },

  // Get MCQ results
  getMCQResults: async (mcqId) => {
    // TODO: Replace with real API call once backend is ready
    console.log('Get MCQ results API call:', mcqId);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          results: [
            {
              id: 1,
              mcqId: mcqId,
              score: 85,
              totalQuestions: 15,
              correctAnswers: 13,
              percentage: 86.67,
              completedAt: "2024-01-20T15:45:00Z"
            }
          ]
        });
      }, 500);
    });
  }
};
