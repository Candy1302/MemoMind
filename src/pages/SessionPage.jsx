import React, { useState, useEffect } from 'react';
import ChatBubble from '../components/ChatBubble';
import Button from '../components/Button';
import Input from '../components/Input';
import { chatMessages } from '../data/dummyData';

/**
 * SessionPage - Main session interface with chat-like interaction
 * Maps to the session interface design with chat bubbles and input
 */
const SessionPage = () => {
  const [messages, setMessages] = useState(chatMessages);
  const [newMessage, setNewMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(true);

  useEffect(() => {
    // Simulate content generation completion
    const timer = setTimeout(() => {
      setIsGenerating(false);
      setMessages(prev => [
        ...prev,
        {
          id: 2,
          type: 'system',
          content: 'Here are the generated notes from your uploaded file:\n\n**Cell Structure and Function**\n\nCells are the basic structural and functional units of all living organisms. They contain various organelles that perform specific functions:\n\n- **Nucleus**: Contains genetic material and controls cell activities\n- **Mitochondria**: Powerhouse of the cell, produces ATP\n- **Ribosomes**: Site of protein synthesis\n- **Endoplasmic Reticulum**: Protein and lipid synthesis\n- **Golgi Apparatus**: Modifies and packages proteins\n\nThis comprehensive overview covers the fundamental concepts of cellular biology.',
          timestamp: new Date().toISOString(),
          isTyping: false
        }
      ]);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: newMessage,
      timestamp: new Date().toISOString(),
      isTyping: false
    };

    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        type: 'system',
        content: 'I understand you want me to make changes. Could you please be more specific about what modifications you would like me to make to the content?',
        timestamp: new Date().toISOString(),
        isTyping: false
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="h-100 d-flex flex-column">
      {/* Chat Container */}
      <div className="chat-container flex-grow-1">
        {messages.map((message) => (
          <ChatBubble
            key={message.id}
            message={message.content}
            isUser={message.type === 'user'}
            timestamp={message.timestamp}
            isTyping={message.isTyping}
          />
        ))}
      </div>

      {/* Action Buttons */}
      <div className="d-flex justify-content-center mb-3">
        <Button
          variant="outline"
          className="me-2"
          icon="bookmark"
          iconPosition="left"
        >
          Bookmark
        </Button>
        <Button
          variant="success"
          icon="download"
          iconPosition="left"
        >
          Download
        </Button>
      </div>

      {/* Input Bar */}
      <div className="input-bar">
        <Button
          variant="dark"
          size="sm"
          icon="arrows-alt-h"
          className="rounded-circle"
        />
        <Input
          type="text"
          placeholder="Please make so and so changes"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-grow-1"
        />
        <Button
          variant="primary"
          size="sm"
          icon="paper-plane"
          className="rounded-circle"
          onClick={handleSendMessage}
          disabled={!newMessage.trim()}
        />
      </div>
    </div>
  );
};

export default SessionPage;
