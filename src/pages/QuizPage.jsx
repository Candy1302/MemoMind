import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import { mcqData } from '../data/dummyData';

/**
 * QuizPage - Multiple choice questions interface
 * Maps to the MCQ quiz design with question and answer options
 */
const QuizPage = () => {
  const { id } = useParams();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState({});

  // Get quiz data (in real app, fetch from API)
  const quiz = mcqData.find(q => q.id === parseInt(id)) || mcqData[0];
  const currentQuestion = quiz.questions[currentQuestionIndex];

  useEffect(() => {
    // Reset state when question changes
    setSelectedAnswer(null);
    setShowResult(false);
  }, [currentQuestionIndex]);

  const handleAnswerSelect = (optionId) => {
    if (showResult) return;
    setSelectedAnswer(optionId);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer) return;

    const isCorrect = currentQuestion.options.find(opt => opt.id === selectedAnswer)?.isCorrect;
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: {
        selected: selectedAnswer,
        correct: currentQuestion.options.find(opt => opt.isCorrect)?.id,
        isCorrect
      }
    }));

    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    setShowResult(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const getOptionClass = (optionId) => {
    if (!showResult) {
      return selectedAnswer === optionId ? 'selected' : '';
    }

    const isCorrect = currentQuestion.options.find(opt => opt.id === optionId)?.isCorrect;
    const isSelected = selectedAnswer === optionId;

    if (isCorrect) return 'correct';
    if (isSelected && !isCorrect) return 'incorrect';
    return '';
  };

  if (!currentQuestion) {
    return (
      <div className="d-flex justify-content-center align-items-center h-100">
        <Card className="text-center">
          <h4>Quiz not found</h4>
          <p>Please check the quiz ID and try again.</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="h-100 d-flex flex-column">
      {/* Question Section */}
      <div className="quiz-question mb-4">
        <h4 className="mb-0">Q. {currentQuestion.question}</h4>
      </div>

      {/* Answer Options */}
      <div className="answer-options mb-4">
        {currentQuestion.options.map((option) => (
          <div
            key={option.id}
            className={`answer-option ${getOptionClass(option.id)}`}
            onClick={() => handleAnswerSelect(option.id)}
          >
            <strong>{option.id}.</strong> {option.text}
          </div>
        ))}
      </div>

      {/* Submit Button */}
      {!showResult && (
        <div className="text-center mb-4">
          <Button
            variant="primary"
            size="lg"
            onClick={handleSubmitAnswer}
            disabled={!selectedAnswer}
          >
            Submit Answer
          </Button>
        </div>
      )}

      {/* Result and Explanation */}
      {showResult && (
        <Card className="mb-4" variant="light">
          <div className="p-3">
            <h6 className="mb-2">
              {answers[currentQuestion.id]?.isCorrect ? (
                <span className="text-success">
                  <i className="fas fa-check-circle me-2"></i>
                  Correct!
                </span>
              ) : (
                <span className="text-danger">
                  <i className="fas fa-times-circle me-2"></i>
                  Incorrect
                </span>
              )}
            </h6>
            <p className="mb-0">{currentQuestion.explanation}</p>
          </div>
        </Card>
      )}

      {/* Navigation Controls */}
      <div className="nav-controls">
        <Button
          variant="outline"
          icon="chevron-left"
          onClick={handlePreviousQuestion}
          disabled={currentQuestionIndex === 0}
        />
        <span className="mx-3">
          {currentQuestionIndex + 1} / {quiz.questions.length}
        </span>
        <Button
          variant="outline"
          icon="chevron-right"
          onClick={handleNextQuestion}
          disabled={currentQuestionIndex === quiz.questions.length - 1}
        />
      </div>

      {/* Follow-up Input */}
      <div className="input-bar mt-auto">
        <Button
          variant="dark"
          size="sm"
          icon="arrows-alt-h"
          className="rounded-circle"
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

export default QuizPage;
