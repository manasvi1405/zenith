// components/ChatPanel/ChatWindow.jsx
import React, { useEffect, useRef } from 'react';

const ChatWindow = ({ chat, onBackClick }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat.messages]);

  return (
    <div className="chat-window">
      <div className="chat-window-header">
        <button className="back-button" onClick={onBackClick}>
          ←
        </button>
        <div className="chat-recipient">
          <img src={chat.avatar} alt={chat.name} className="recipient-avatar" />
          <span className="recipient-name">{chat.name}</span>
        </div>
      </div>
      
      <div className="messages-container">
        {chat.messages.map(message => (
          <div key={message.id} className={`message ${message.isSelf ? 'self' : 'other'}`}>
            <div className="message-content">
              {message.content}
              <span className="message-timestamp">{message.timestamp}</span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

export default ChatWindow;