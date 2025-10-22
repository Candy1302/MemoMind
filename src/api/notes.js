// Notes API functions
// TODO: Replace with real API calls once backend is ready

export const notesAPI = {
  // Get all notes
  getNotes: async () => {
    // TODO: Replace with real API call once backend is ready
    console.log('Get notes API call');
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          notes: [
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
            }
          ]
        });
      }, 500);
    });
  },

  // Get note by ID
  getNote: async (noteId) => {
    // TODO: Replace with real API call once backend is ready
    console.log('Get note API call:', noteId);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          note: {
            id: noteId,
            title: "Biology Notes - Cell Structure",
            content: "Cell structure is the fundamental concept in biology. All living organisms are composed of cells, which are the basic structural and functional units of life.",
            createdAt: "2024-01-20T10:00:00Z",
            updatedAt: "2024-01-20T10:00:00Z",
            tags: ["biology", "cell", "structure"]
          }
        });
      }, 500);
    });
  },

  // Create new note
  createNote: async (noteData) => {
    // TODO: Replace with real API call once backend is ready
    console.log('Create note API call:', noteData);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          note: {
            id: Date.now(),
            ...noteData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
        });
      }, 1000);
    });
  },

  // Update note
  updateNote: async (noteId, updates) => {
    // TODO: Replace with real API call once backend is ready
    console.log('Update note API call:', { noteId, updates });
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          note: {
            id: noteId,
            ...updates,
            updatedAt: new Date().toISOString()
          }
        });
      }, 1000);
    });
  },

  // Delete note
  deleteNote: async (noteId) => {
    // TODO: Replace with real API call once backend is ready
    console.log('Delete note API call:', noteId);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 500);
    });
  },

  // Search notes
  searchNotes: async (query) => {
    // TODO: Replace with real API call once backend is ready
    console.log('Search notes API call:', query);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          notes: [
            {
              id: 1,
              title: "Biology Notes - Cell Structure",
              content: "Cell structure is the fundamental concept in biology...",
              createdAt: "2024-01-20T10:00:00Z",
              updatedAt: "2024-01-20T10:00:00Z",
              tags: ["biology", "cell", "structure"]
            }
          ]
        });
      }, 500);
    });
  }
};
