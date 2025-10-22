import React, { useState, useRef } from 'react';
import { FILE_UPLOAD } from '../utils/constants';
import { formatFileSize, isFileTypeAllowed } from '../utils/helpers';

/**
 * FileUpload Component - File upload area with drag and drop
 * Maps to the upload button/area in the NewSessionPage design
 */
const FileUpload = ({ onFileSelect, disabled = false, className = '' }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileSelect = (file) => {
    setError('');
    
    // Validate file type
    if (!isFileTypeAllowed(file.name, FILE_UPLOAD.ALLOWED_TYPES)) {
      setError('Invalid file type. Please upload a PDF, DOC, DOCX, TXT, or MD file.');
      return;
    }

    // Validate file size
    if (file.size > FILE_UPLOAD.MAX_SIZE) {
      setError(`File size must be less than ${FILE_UPLOAD.MAX_SIZE_MB}MB.`);
      return;
    }

    setSelectedFile(file);
    if (onFileSelect) {
      onFileSelect(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    if (!disabled) {
      setIsDragOver(true);
    }
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (disabled) return;

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleClick = () => {
    if (!disabled && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleInputChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  return (
    <div className={`file-upload-container ${className}`}>
      <div
        className={`upload-area ${isDragOver ? 'dragover' : ''} ${disabled ? 'disabled' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        style={{
          opacity: disabled ? 0.6 : 1,
          cursor: disabled ? 'not-allowed' : 'pointer'
        }}
      >
        {selectedFile ? (
          <div className="selected-file">
            <i className="fas fa-file-alt fa-3x text-primary-purple mb-3"></i>
            <h5 className="mb-2">{selectedFile.name}</h5>
            <p className="text-muted mb-0">{formatFileSize(selectedFile.size)}</p>
          </div>
        ) : (
          <div className="upload-prompt">
            <i className="fas fa-cloud-upload-alt fa-3x text-primary-purple mb-3"></i>
            <h5 className="mb-2">Upload your file to start a session :)</h5>
            <div className="upload-button">
              <span className="btn btn-dark btn-lg">
                Upload
                <i className="fas fa-cloud-upload-alt ms-2"></i>
              </span>
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="alert alert-danger mt-3" role="alert">
          <i className="fas fa-exclamation-triangle me-2"></i>
          {error}
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept={FILE_UPLOAD.ALLOWED_TYPES.join(',')}
        onChange={handleInputChange}
        style={{ display: 'none' }}
        disabled={disabled}
      />

      {selectedFile && (
        <div className="mt-3">
          <Button
            variant="outline"
            onClick={() => {
              setSelectedFile(null);
              setError('');
              if (fileInputRef.current) {
                fileInputRef.current.value = '';
              }
            }}
          >
            <i className="fas fa-times me-2"></i>
            Remove File
          </Button>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
