// components/ChatPanel/RecentChats.jsx
import React from 'react';

const RecentChats = ({ chats, onChatSelect }) => {
  return (
    <div className="recent-chats">
      <div className="chat-panel-header">
        <h3>Recent Chats</h3>
      </div>
      <div className="chats-list">
        {chats.map(chat => (
          <div 
            key={chat.id} 
            className={`chat-item ${chat.unread > 0 ? 'unread' : ''}`}
            onClick={() => onChatSelect(chat.id)}
          >
            <div className="chat-avatar">
              <img src={chat.avatar} alt={chat.name} />
              {chat.unread > 0 && <span className="unread-badge">{chat.unread}</span>}
            </div>
            <div className="chat-info">
              <div className="chat-name">{chat.name}</div>
              <div className="chat-last-message">{chat.lastMessage}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentChats;