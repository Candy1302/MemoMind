import React from 'react';

/**
 * ProgressBar Component - Reusable progress bar
 * Used for showing upload progress and other progress indicators
 */
const ProgressBar = ({ 
  progress = 0, 
  variant = 'success', 
  size = 'md',
  animated = false,
  striped = false,
  label = null,
  className = '',
  ...props 
}) => {
  const baseClasses = 'progress';
  const sizeClasses = {
    sm: 'progress-sm',
    md: '',
    lg: 'progress-lg'
  };

  const progressClasses = [
    baseClasses,
    sizeClasses[size],
    className
  ].filter(Boolean).join(' ');

  const barClasses = [
    'progress-bar',
    `bg-${variant}`,
    animated ? 'progress-bar-animated' : '',
    striped ? 'progress-bar-striped' : ''
  ].filter(Boolean).join(' ');

  return (
    <div className={progressClasses} {...props}>
      <div
        className={barClasses}
        role="progressbar"
        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        aria-valuenow={progress}
        aria-valuemin="0"
        aria-valuemax="100"
      >
        {label && (
          <span className="progress-label">
            {label}
          </span>
        )}
      </div>
    </div>
  );
};

export default ProgressBar;
