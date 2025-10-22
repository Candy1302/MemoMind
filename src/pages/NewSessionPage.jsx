import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FileUpload from '../components/FileUpload';
import Button from '../components/Button';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import { SESSION_TYPES } from '../utils/constants';

/**
 * NewSessionPage - Initial upload screen
 * Maps to the first design screen with upload functionality
 */
const NewSessionPage = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [sessionType, setSessionType] = useState(null);

  const handleFileSelect = (file) => {
    setSelectedFile(file);
  };

  const handleStartSession = () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          // Navigate to session page after upload completes
          setTimeout(() => {
            navigate('/session/new');
          }, 1000);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleSessionTypeSelect = (type) => {
    setSessionType(type);
  };

  if (isUploading) {
    return (
      <div className="d-flex justify-content-center align-items-center h-100">
        <Card className="text-center" style={{ maxWidth: '400px' }}>
          <div className="p-4">
            <h4 className="mb-3">Uploading...</h4>
            <ProgressBar 
              progress={uploadProgress} 
              variant="success"
              animated={true}
              striped={true}
            />
            <p className="mt-3 mb-0 text-muted">
              Processing your file...
            </p>
          </div>
        </Card>
      </div>
    );
  }

  if (sessionType && selectedFile) {
    return (
      <div className="d-flex justify-content-center align-items-center h-100">
        <Card className="text-center" style={{ maxWidth: '500px' }}>
          <div className="p-4">
            <h4 className="mb-4">What do you want to do?</h4>
            <div className="row g-3">
              <div className="col-4">
                <Card
                  className="h-100 text-center p-3 cursor-pointer"
                  onClick={() => handleSessionTypeSelect(SESSION_TYPES.NOTES)}
                  style={{ 
                    backgroundColor: sessionType === SESSION_TYPES.NOTES ? '#E0BBE4' : '#f8f9fa',
                    border: sessionType === SESSION_TYPES.NOTES ? '2px solid #957DAD' : '1px solid #dee2e6'
                  }}
                >
                  <i className="fas fa-file-text fa-2x mb-2 text-primary-purple"></i>
                  <h6 className="mb-0">Notes</h6>
                </Card>
              </div>
              <div className="col-4">
                <Card
                  className="h-100 text-center p-3 cursor-pointer"
                  onClick={() => handleSessionTypeSelect(SESSION_TYPES.MCQ)}
                  style={{ 
                    backgroundColor: sessionType === SESSION_TYPES.MCQ ? '#E0BBE4' : '#f8f9fa',
                    border: sessionType === SESSION_TYPES.MCQ ? '2px solid #957DAD' : '1px solid #dee2e6'
                  }}
                >
                  <i className="fas fa-question-circle fa-2x mb-2 text-success"></i>
                  <h6 className="mb-0">MCQs</h6>
                </Card>
              </div>
              <div className="col-4">
                <Card
                  className="h-100 text-center p-3 cursor-pointer"
                  onClick={() => handleSessionTypeSelect(SESSION_TYPES.FLASHCARDS)}
                  style={{ 
                    backgroundColor: sessionType === SESSION_TYPES.FLASHCARDS ? '#E0BBE4' : '#f8f9fa',
                    border: sessionType === SESSION_TYPES.FLASHCARDS ? '2px solid #957DAD' : '1px solid #dee2e6'
                  }}
                >
                  <i className="fas fa-layer-group fa-2x mb-2 text-success"></i>
                  <h6 className="mb-0">Flash Cards</h6>
                </Card>
              </div>
            </div>
            <div className="mt-4">
              <Button
                variant="primary"
                size="lg"
                onClick={handleStartSession}
                disabled={!sessionType}
              >
                Start Session
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="d-flex justify-content-center align-items-center h-100">
      <div className="text-center">
        <h4 className="mb-4 text-muted">Upload your file to start a session :)</h4>
        <FileUpload 
          onFileSelect={handleFileSelect}
          className="mb-4"
        />
        {selectedFile && (
          <Button
            variant="primary"
            size="lg"
            onClick={() => setSessionType('selecting')}
          >
            Continue
          </Button>
        )}
      </div>
    </div>
  );
};

export default NewSessionPage;
