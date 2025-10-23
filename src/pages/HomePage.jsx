import React from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'

const HomePage = () => {
  return (
    <div className="container-fluid">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold text-dark mb-4">
              Welcome to MemoMind
            </h1>
            <p className="lead text-muted mb-5">
              Your intelligent study companion for effective learning and revision
            </p>
          </div>

          {/* Action Cards */}
          <div className="row g-4">
            <div className="col-md-4">
              <Link to="/upload" className="text-decoration-none">
                <div className="card card-custom h-100 text-center p-4 upload-area">
                  <div className="card-body d-flex flex-column justify-content-center">
                    <div className="mb-3">
                      <Icon name="upload" size="xl" />
                    </div>
                    <h5 className="card-title text-dark">Upload File</h5>
                    <p className="card-text text-muted">
                      Start a new session by uploading your study material
                    </p>
                  </div>
                </div>
              </Link>
            </div>

            <div className="col-md-4">
              <Link to="/mcq-session" className="text-decoration-none">
                <div className="card card-custom h-100 text-center p-4">
                  <div className="card-body d-flex flex-column justify-content-center">
                    <div className="mb-3">
                      <Icon name="mcq" size="xl" />
                    </div>
                    <h5 className="card-title text-dark">MCQs</h5>
                    <p className="card-text text-muted">
                      Practice with multiple choice questions
                    </p>
                  </div>
                </div>
              </Link>
            </div>

            <div className="col-md-4">
              <Link to="/notes" className="text-decoration-none">
                <div className="card card-custom h-100 text-center p-4">
                  <div className="card-body d-flex flex-column justify-content-center">
                    <div className="mb-3">
                      <Icon name="notes" size="xl" />
                    </div>
                    <h5 className="card-title text-dark">Notes</h5>
                    <p className="card-text text-muted">
                      Review your generated study notes
                    </p>
                  </div>
                </div>
              </Link>
            </div>

            <div className="col-md-4">
              <Link to="/flashcards" className="text-decoration-none">
                <div className="card card-custom h-100 text-center p-4">
                  <div className="card-body d-flex flex-column justify-content-center">
                    <div className="mb-3">
                      <Icon name="flashcards" size="xl" />
                    </div>
                    <h5 className="card-title text-dark">Flash Cards</h5>
                    <p className="card-text text-muted">
                      Study with interactive flashcards
                    </p>
                  </div>
                </div>
              </Link>
            </div>

            <div className="col-md-4">
              <Link to="/revision" className="text-decoration-none">
                <div className="card card-custom h-100 text-center p-4">
                  <div className="card-body d-flex flex-column justify-content-center">
                    <div className="mb-3">
                      <Icon name="revision" size="xl" />
                    </div>
                    <h5 className="card-title text-dark">Revision</h5>
                    <p className="card-text text-muted">
                      Review your study progress
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
