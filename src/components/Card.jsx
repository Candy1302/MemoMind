import React from 'react';

/**
 * Card Component - Reusable card component
 * Used for displaying content in card format throughout the app
 */
const Card = ({ 
  children, 
  className = '', 
  header = null, 
  footer = null,
  variant = 'default',
  onClick = null,
  ...props 
}) => {
  const baseClasses = 'card';
  const variantClasses = {
    default: '',
    primary: 'bg-primary-purple text-white',
    light: 'bg-light-purple',
    shadow: 'shadow-custom'
  };

  const cardClasses = [
    baseClasses,
    variantClasses[variant],
    onClick ? 'cursor-pointer' : '',
    className
  ].filter(Boolean).join(' ');

  const CardContent = () => (
    <>
      {header && (
        <div className="card-header">
          {header}
        </div>
      )}
      <div className="card-body">
        {children}
      </div>
      {footer && (
        <div className="card-footer">
          {footer}
        </div>
      )}
    </>
  );

  if (onClick) {
    return (
      <div 
        className={cardClasses} 
        onClick={onClick}
        style={{ cursor: 'pointer' }}
        {...props}
      >
        <CardContent />
      </div>
    );
  }

  return (
    <div className={cardClasses} {...props}>
      <CardContent />
    </div>
  );
};

export default Card;
