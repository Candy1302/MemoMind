import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './layouts/Layout'
import HomePage from './pages/HomePage'
import UploadPage from './pages/UploadPage'
import MCQSessionPage from './pages/MCQSessionPage'
import NotesPage from './pages/NotesPage'
import FlashCardsPage from './pages/FlashCardsPage'
import RevisionPage from './pages/RevisionPage'
import GenerateNotesPage from './pages/GenerateNotesPage'
import GenerateMCQPage from './pages/GenerateMCQPage'
import GenerateFlashcardsPage from './pages/GenerateFlashcardsPage'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/mcq-session" element={<MCQSessionPage />} />
          <Route path="/notes" element={<NotesPage />} />
          <Route path="/flashcards" element={<FlashCardsPage />} />
          <Route path="/revision" element={<RevisionPage />} />
          <Route path="/generate-notes" element={<GenerateNotesPage />} />
          <Route path="/generate-mcq" element={<GenerateMCQPage />} />
          <Route path="/generate-flashcards" element={<GenerateFlashcardsPage />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
