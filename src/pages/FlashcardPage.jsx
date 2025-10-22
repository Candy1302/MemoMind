import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
import { flashcardData } from '../data/dummyData';

/**
 * FlashcardPage - Flashcard study interface
 * Maps to the flashcard study design with front/back cards
 */
const FlashcardPage = () => {
  const { id } = useParams();
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [studyMode, setStudyMode] = useState('front'); // 'front' or 'back'

  // Get flashcard data (in real app, fetch from API)
  const flashcardSet = flashcardData.find(f => f.id === parseInt(id)) || flashcardData[0];
  const currentCard = flashcardSet.cards[currentCardIndex];

  useEffect(() => {
    setShowAnswer(false);
    setStudyMode('front');
  }, [currentCardIndex]);

  const handleShowAnswer = () => {
    setShowAnswer(true);
    setStudyMode('back');
  };

  const handleHideAnswer = () => {
    setShowAnswer(false);
    setStudyMode('front');
  };

  const handleNextCard = () => {
    if (currentCardIndex < flashcardSet.cards.length - 1) {
      setCurrentCardIndex(prev => prev + 1);
    }
  };

  const handlePreviousCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(prev => prev - 1);
    }
  };

  const handleShuffle = () => {
    // TODO: Implement shuffle functionality
    console.log('Shuffle cards');
  };

  if (!currentCard) {
    return (
      <div className="d-flex justify-content-center align-items-center h-100">
        <div className="text-center">
          <h4>Flashcard set not found</h4>
          <p>Please check the flashcard ID and try again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-100 d-flex flex-column">
      {/* Flashcard Display */}
      <div className="flashcard flex-grow-1 d-flex align-items-center justify-content-center">
        <div className="text-center">
          {studyMode === 'front' ? (
            <div>
              <h3 className="mb-4">Prompt/Question</h3>
              <p className="fs-5">{currentCard.front}</p>
              {!showAnswer && (
                <Button
                  variant="light"
                  size="lg"
                  onClick={handleShowAnswer}
                  className="mt-4"
                >
                  Show
                </Button>
              )}
            </div>
          ) : (
            <div>
              <h3 className="mb-4">Definition/Answer</h3>
              <p className="fs-5">{currentCard.back}</p>
              <Button
                variant="light"
                size="lg"
                onClick={handleHideAnswer}
                className="mt-4"
              >
                Hide
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="nav-controls">
        <Button
          variant="outline"
          icon="bookmark"
          className="rounded-circle"
        />
        <Button
          variant="outline"
          icon="chevron-left"
          onClick={handlePreviousCard}
          disabled={currentCardIndex === 0}
        />
        <span className="mx-3">
          {currentCardIndex + 1} / {flashcardSet.cards.length}
        </span>
        <Button
          variant="outline"
          icon="chevron-right"
          onClick={handleNextCard}
          disabled={currentCardIndex === flashcardSet.cards.length - 1}
        />
      </div>

      {/* Follow-up Input */}
      <div className="input-bar">
        <Button
          variant="dark"
          size="sm"
          icon="arrows-alt-h"
          className="rounded-circle"
          onClick={handleShuffle}
        />
        <Input
          type="text"
          placeholder="Follow up"
          className="flex-grow-1"
        />
        <Button
          variant="primary"
          size="sm"
          icon="paper-plane"
          className="rounded-circle"
        />
      </div>
    </div>
  );
};

export default FlashcardPage;
