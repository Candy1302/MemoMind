import React from 'react';

/**
 * Input Component - Reusable input field component
 * Used for form inputs throughout the application
 */
const Input = ({ 
  type = 'text',
  placeholder = '',
  value = '',
  onChange = () => {},
  onBlur = () => {},
  onFocus = () => {},
  disabled = false,
  required = false,
  error = null,
  label = null,
  icon = null,
  iconPosition = 'left',
  className = '',
  size = 'md',
  ...props 
}) => {
  const baseClasses = 'form-control';
  const sizeClasses = {
    sm: 'form-control-sm',
    md: '',
    lg: 'form-control-lg'
  };

  const inputClasses = [
    baseClasses,
    sizeClasses[size],
    error ? 'is-invalid' : '',
    className
  ].filter(Boolean).join(' ');

  const renderIcon = () => {
    if (!icon) return null;
    return <i className={`fas fa-${icon}`}></i>;
  };

  const inputElement = (
    <input
      type={type}
      className={inputClasses}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      onFocus={onFocus}
      disabled={disabled}
      required={required}
      {...props}
    />
  );

  if (label || icon) {
    return (
      <div className="input-group">
        {label && (
          <label className="form-label w-100">
            {label}
            {required && <span className="text-danger ms-1">*</span>}
          </label>
        )}
        
        <div className={`input-group ${icon ? 'has-icon' : ''}`}>
          {icon && iconPosition === 'left' && (
            <span className="input-group-text">
              {renderIcon()}
            </span>
          )}
          
          {inputElement}
          
          {icon && iconPosition === 'right' && (
            <span className="input-group-text">
              {renderIcon()}
            </span>
          )}
        </div>
        
        {error && (
          <div className="invalid-feedback">
            {error}
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      {inputElement}
      {error && (
        <div className="invalid-feedback">
          {error}
        </div>
      )}
    </>
  );
};

export default Input;
