import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';
import { mcqData } from '../data/dummyData';
import { formatRelativeTime } from '../utils/helpers';

/**
 * MCQsPage - MCQ sets listing and management
 * Maps to the MCQ listing design with cards showing name and date
 */
const MCQsPage = () => {
  const [mcqSets, setMcqSets] = useState(mcqData);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMCQs = mcqSets.filter(mcq =>
    mcq.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mcq.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteMCQ = (mcqId) => {
    if (window.confirm('Are you sure you want to delete this MCQ set?')) {
      setMcqSets(prev => prev.filter(mcq => mcq.id !== mcqId));
    }
  };

  const handleCreateMCQ = () => {
    // TODO: Implement create MCQ functionality
    console.log('Create new MCQ set');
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
        <h2 className="mb-0">MCQ Sets</h2>
        <Button
          variant="primary"
          icon="plus"
          onClick={handleCreateMCQ}
        >
          New MCQ Set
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
            placeholder="Search MCQ sets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* MCQ Sets Grid */}
      <div className="row g-3">
        {filteredMCQs.length > 0 ? (
          filteredMCQs.map((mcq) => (
            <div key={mcq.id} className="col-md-6 col-lg-4">
              <Card
                className="h-100"
                onClick={() => console.log('Open MCQ set:', mcq.id)}
              >
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <h6 className="card-title mb-0">{mcq.title}</h6>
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
                          to={`/quiz/${mcq.id}`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <i className="fas fa-play me-2"></i>
                          Start Quiz
                        </Link>
                      </li>
                      <li>
                        <button
                          className="dropdown-item"
                          onClick={(e) => {
                            e.stopPropagation();
                            console.log('Edit MCQ set:', mcq.id);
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
                            handleDeleteMCQ(mcq.id);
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
                  {mcq.description}
                </p>
                
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className={`badge bg-${getDifficultyColor(mcq.difficulty)}`}>
                    {mcq.difficulty.charAt(0).toUpperCase() + mcq.difficulty.slice(1)}
                  </span>
                  <small className="text-muted">
                    {mcq.totalQuestions} questions
                  </small>
                </div>
                
                <div className="d-flex justify-content-between align-items-center">
                  <small className="text-muted">
                    {formatRelativeTime(mcq.createdAt)}
                  </small>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Navigate to quiz
                      window.location.href = `/quiz/${mcq.id}`;
                    }}
                  >
                    Start
                  </Button>
                </div>
              </Card>
            </div>
          ))
        ) : (
          <div className="col-12">
            <Card className="text-center py-5">
              <i className="fas fa-question-circle fa-3x text-muted mb-3"></i>
              <h4 className="text-muted mb-3">No MCQ sets found</h4>
              <p className="text-muted mb-4">
                {searchTerm ? 'No MCQ sets match your search criteria.' : 'You haven\'t created any MCQ sets yet.'}
              </p>
              {!searchTerm && (
                <Button
                  variant="primary"
                  onClick={handleCreateMCQ}
                >
                  Create Your First MCQ Set
                </Button>
              )}
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default MCQsPage;
