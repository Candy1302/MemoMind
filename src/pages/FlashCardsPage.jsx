import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { flashcardData } from '../data/dummyData';
import { formatRelativeTime } from '../utils/helpers';

/**
 * FlashCardsPage - Flashcard sets listing and management
 * Maps to the flashcard sets listing design with cards showing name and date
 */
const FlashCardsPage = () => {
  const [flashcardSets, setFlashcardSets] = useState(flashcardData);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFlashcards = flashcardSets.filter(flashcard =>
    flashcard.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    flashcard.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteFlashcard = (flashcardId) => {
    if (window.confirm('Are you sure you want to delete this flashcard set?')) {
      setFlashcardSets(prev => prev.filter(flashcard => flashcard.id !== flashcardId));
    }
  };

  const handleCreateFlashcard = () => {
    // TODO: Implement create flashcard functionality
    console.log('Create new flashcard set');
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'success';
      case 'medium': return 'warning';
      case 'hard': return 'danger';
      default: return 'secondary';
    }
  };

  return (
    <div className="h-100">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Flashcard Sets</h2>
        <Button
          variant="primary"
          icon="plus"
          onClick={handleCreateFlashcard}
        >
          New Flashcard Set
        </Button>
      </div>

      {/* Search Bar */}
      <div className="mb-4">
        <div className="input-group">
          <span className="input-group-text">
            <i className="fas fa-search"></i>
          </span>
          <input
            type="text"
            className="form-control"
            placeholder="Search flashcard sets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Flashcard Sets Grid */}
      <div className="row g-3">
        {filteredFlashcards.length > 0 ? (
          filteredFlashcards.map((flashcard) => (
            <div key={flashcard.id} className="col-md-6 col-lg-4">
              <Card
                className="h-100"
                onClick={() => console.log('Open flashcard set:', flashcard.id)}
              >
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <h6 className="card-title mb-0">{flashcard.title}</h6>
                  <div className="dropdown">
                    <button
                      className="btn btn-link btn-sm p-0"
                      type="button"
                      data-bs-toggle="dropdown"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <i className="fas fa-ellipsis-v"></i>
                    </button>
                    <ul className="dropdown-menu">
                      <li>
                        <Link
                          className="dropdown-item"
                          to={`/flashcards/${flashcard.id}/study`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <i className="fas fa-play me-2"></i>
                          Study
                        </Link>
                      </li>
                      <li>
                        <button
                          className="dropdown-item"
                          onClick={(e) => {
                            e.stopPropagation();
                            console.log('Edit flashcard set:', flashcard.id);
                          }}
                        >
                          <i className="fas fa-edit me-2"></i>
                          Edit
                        </button>
                      </li>
                      <li>
                        <button
                          className="dropdown-item text-danger"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteFlashcard(flashcard.id);
                          }}
                        >
                          <i className="fas fa-trash me-2"></i>
                          Delete
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
                
                <p className="card-text text-muted small mb-3">
                  {flashcard.description}
                </p>
                
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className={`badge bg-${getDifficultyColor(flashcard.difficulty)}`}>
                    {flashcard.difficulty.charAt(0).toUpperCase() + flashcard.difficulty.slice(1)}
                  </span>
                  <small className="text-muted">
                    {flashcard.totalCards} cards
                  </small>
                </div>
                
                <div className="d-flex justify-content-between align-items-center">
                  <small className="text-muted">
                    {formatRelativeTime(flashcard.createdAt)}
                  </small>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Navigate to flashcard study
                      window.location.href = `/flashcards/${flashcard.id}/study`;
                    }}
                  >
                    Study
                  </Button>
                </div>
              </Card>
            </div>
          ))
        ) : (
          <div className="col-12">
            <Card className="text-center py-5">
              <i className="fas fa-layer-group fa-3x text-muted mb-3"></i>
              <h4 className="text-muted mb-3">No flashcard sets found</h4>
              <p className="text-muted mb-4">
                {searchTerm ? 'No flashcard sets match your search criteria.' : 'You haven\'t created any flashcard sets yet.'}
              </p>
              {!searchTerm && (
                <Button
                  variant="primary"
                  onClick={handleCreateFlashcard}
                >
                  Create Your First Flashcard Set
                </Button>
              )}
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default FlashCardsPage;
