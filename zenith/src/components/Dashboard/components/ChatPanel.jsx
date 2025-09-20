// components/ChatPanel/ChatPanel.jsx
import React, { useState } from 'react';
import RecentChats from './RecentChats';
import ChatWindow from './ChatWindow';
import MessageInput from './MessageInput';

const ChatPanel = () => {
  const [activeChatId, setActiveChatId] = useState(null);
  const [chats, setChats] = useState([
    {
      id: 1,
      name: "John Doe",
      avatar: "/assets/john.png",
      lastMessage: "When can we discuss the project details?",
      unread: 2,
      messages: [
        { id: 1, sender: "John Doe", content: "Hi there! I saw your project posting.", timestamp: "10:30 AM", isSelf: false },
        { id: 2, sender: "You", content: "Hello John! Thanks for reaching out.", timestamp: "10:32 AM", isSelf: true },
        { id: 3, sender: "John Doe", content: "I have experience with similar projects.", timestamp: "10:35 AM", isSelf: false },
        { id: 4, sender: "You", content: "That's great! What kind of projects have you worked on?", timestamp: "10:40 AM", isSelf: true },
        { id: 5, sender: "John Doe", content: "I've built several e-commerce platforms and mobile apps.", timestamp: "10:45 AM", isSelf: false },
        { id: 6, sender: "John Doe", content: "When can we discuss the project details?", timestamp: "10:50 AM", isSelf: false },
      ]
    },
    {
      id: 2,
      name: "Sarah Wilson",
      avatar: "/assets/sarah.png",
      lastMessage: "I've sent you my portfolio.",
      unread: 0,
      messages: [
        { id: 1, sender: "Sarah Wilson", content: "Hello, I'm interested in your AI chatbot project.", timestamp: "9:15 AM", isSelf: false },
        { id: 2, sender: "You", content: "Hi Sarah! Do you have experience with NLP?", timestamp: "9:20 AM", isSelf: true },
        { id: 3, sender: "Sarah Wilson", content: "Yes, I've worked with BERT and GPT models.", timestamp: "9:25 AM", isSelf: false },
        { id: 4, sender: "You", content: "That sounds perfect! Can you share some examples of your work?", timestamp: "9:30 AM", isSelf: true },
        { id: 5, sender: "Sarah Wilson", content: "I've sent you my portfolio.", timestamp: "9:35 AM", isSelf: false },
      ]
    },
    {
      id: 3,
      name: "Michael Chen",
      avatar: "/assets/michael.png",
      lastMessage: "What's the budget for this project?",
      unread: 1,
      messages: [
        { id: 1, sender: "Michael Chen", content: "Hi there, I'm a full-stack developer.", timestamp: "Yesterday", isSelf: false },
        { id: 2, sender: "You", content: "Hello Michael! We're looking for someone with API integration experience.", timestamp: "Yesterday", isSelf: true },
        { id: 3, sender: "Michael Chen", content: "I have extensive experience with RESTful APIs and GraphQL.", timestamp: "Yesterday", isSelf: false },
        { id: 4, sender: "You", content: "That's exactly what we need! When can you start?", timestamp: "Yesterday", isSelf: true },
        { id: 5, sender: "Michael Chen", content: "What's the budget for this project?", timestamp: "Today", isSelf: false },
      ]
    },
    {
      id: 4,
      name: "Emily Johnson",
      avatar: "/assets/emily.png",
      lastMessage: "Looking forward to our meeting tomorrow.",
      unread: 0,
      messages: [
        { id: 1, sender: "Emily Johnson", content: "Hello, I'm a UI/UX designer with 5 years of experience.", timestamp: "Monday", isSelf: false },
        { id: 2, sender: "You", content: "Hi Emily! We're looking to redesign our e-commerce platform.", timestamp: "Monday", isSelf: true },
        { id: 3, sender: "Emily Johnson", content: "I've worked on similar projects before. Would you like to see my portfolio?", timestamp: "Monday", isSelf: false },
        { id: 4, sender: "You", content: "Yes, please! Also, can we schedule a call to discuss requirements?", timestamp: "Tuesday", isSelf: true },
        { id: 5, sender: "Emily Johnson", content: "Looking forward to our meeting tomorrow.", timestamp: "Today", isSelf: false },
      ]
    },
  ]);

  const handleChatSelect = (chatId) => {
    setActiveChatId(chatId);
    
    // Mark messages as read
    setChats(chats.map(chat => {
      if (chat.id === chatId) {
        return { ...chat, unread: 0 };
      }
      return chat;
    }));
  };

  const handleBackButton = () => {
    setActiveChatId(null);
  };

  const handleSendMessage = (message) => {
    if (!message.trim() || !activeChatId) return;

    const newMessage = {
      id: Date.now(),
      sender: "You",
      content: message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isSelf: true
    };

    setChats(chats.map(chat => {
      if (chat.id === activeChatId) {
        return {
          ...chat,
          messages: [...chat.messages, newMessage],
          lastMessage: message
        };
      }
      return chat;
    }));
  };

  return (
    <div className="chat-panel">
      {activeChatId === null ? (
        <RecentChats chats={chats} onChatSelect={handleChatSelect} />
      ) : (
        <>
          <ChatWindow 
            chat={chats.find(c => c.id === activeChatId)} 
            onBackClick={handleBackButton} 
          />
          <MessageInput onSendMessage={handleSendMessage} />
        </>
      )}
    </div>
  );
};

export default ChatPanel;