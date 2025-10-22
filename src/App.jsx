import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import NewSessionPage from './pages/NewSessionPage';
import SessionPage from './pages/SessionPage';
import QuizPage from './pages/QuizPage';
import FlashcardPage from './pages/FlashcardPage';
import NotesPage from './pages/NotesPage';
import MCQsPage from './pages/MCQsPage';
import FlashCardsPage from './pages/FlashCardsPage';

/**
 * App Component - Main application component with routing
 * Sets up all routes and provides the main layout structure
 */
function App() {
  return (
    <div className="App">
      <Routes>
        {/* Main Layout Routes */}
        <Route path="/" element={<MainLayout />}>
          {/* Default redirect to new session */}
          <Route index element={<Navigate to="/new-session" replace />} />
          
          {/* New Session Route */}
          <Route path="new-session" element={<NewSessionPage />} />
          
          {/* Session Routes */}
          <Route path="session/:id" element={<SessionPage />} />
          <Route path="session/new" element={<SessionPage />} />
          
          {/* Revision Routes */}
          <Route path="revision/notes" element={<NotesPage />} />
          <Route path="revision/mcqs" element={<MCQsPage />} />
          <Route path="revision/flashcards" element={<FlashCardsPage />} />
          
          {/* Quiz Routes */}
          <Route path="quiz/:id" element={<QuizPage />} />
          
          {/* Flashcard Study Routes */}
          <Route path="flashcards/:id/study" element={<FlashcardPage />} />
          
          {/* Catch all route - redirect to new session */}
          <Route path="*" element={<Navigate to="/new-session" replace />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
