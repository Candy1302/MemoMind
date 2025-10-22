import React from 'react';
import { formatRelativeTime } from '../utils/helpers';

/**
 * ChatBubble Component - Message bubble for chat interface
 * Used in session pages for displaying messages
 */
const ChatBubble = ({ 
  message, 
  isUser = false, 
  timestamp = null,
  isTyping = false,
  className = '' 
}) => {
  const bubbleClasses = [
    'chat-bubble',
    isUser ? 'user' : 'system',
    isTyping ? 'typing' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={bubbleClasses}>
      <div className="message-content">
        {isTyping ? (
          <div className="typing-indicator">
            <span>{message}</span>
            <div className="typing-dots">
              <span>.</span>
              <span>.</span>
              <span>.</span>
            </div>
          </div>
        ) : (
          <p className="mb-0">{message}</p>
        )}
      </div>
      {timestamp && !isTyping && (
        <small className="message-time text-muted">
          {formatRelativeTime(timestamp)}
        </small>
      )}
    </div>
  );
};

export default ChatBubble;
