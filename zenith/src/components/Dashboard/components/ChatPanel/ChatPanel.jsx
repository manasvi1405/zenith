import React, { useState, useEffect } from 'react';
import RecentChats from './RecentChats';
import ChatWindow from './ChatWindow';
import MessageInput from './MessageInput';
import config from '../../../../config'; // Ensure you import API base URL config

const ChatPanel = () => {
  const [activeChatId, setActiveChatId] = useState(null);
  const [activeUserId, setActiveUserId] = useState(null);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [currentUserData, setCurrentUserData] = useState(null);
  const [chats, setChats] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getUserData = () => {
      try {
        const userData = JSON.parse(sessionStorage.getItem("loggedUser"))?.user;
        if (userData && userData._id) {
          setCurrentUserId(userData._id);
          setCurrentUserData(userData);
          fetchRecentChats(userData._id);
        } else {
          setError("No user logged in. Please sign in first.");
          setLoading(false);
        }
      } catch (err) {
        console.error("Error getting user data:", err);
        setError("Failed to retrieve user data. Please sign in again.");
        setLoading(false);
      }
    };

    getUserData();
  }, []);

  const fetchRecentChats = async (userId) => {
    try {
      setLoading(true);

      const contactsResponse = await fetch(`${config.API_BASE_URL}/api/communication/contacts/${userId}`);
      const contacts = contactsResponse.ok ? await contactsResponse.json() : [];

      console.log("Contacts:", JSON.stringify(contacts, null, 2));
      
      const groupsResponse = await fetch(`${config.API_BASE_URL}/api/communication/groups/${userId}`);
      const groups = groupsResponse.ok ? await groupsResponse.json() : [];

      console.log("Groups:", JSON.stringify(groups, null, 2));

      const formattedChats = [
        ...Array.isArray(contacts) ? contacts.map(contact => ({
          id: contact._id,
          userId: contact._id,
          name: contact.username || "Unknown Contact",
          avatar: contact.avatar || "/assets/default.png",
          lastMessage: contact.lastMessage || "Start a conversation",
          unread: contact.unreadCount || 0,
          type: "contact"
        })) : [],
        ...Array.isArray(groups) ? groups.map(group => ({
          id: group._id,
          userId: null,
          name: group.name || "Unnamed Group",
          avatar: group.groupAvatar || "/assets/group_default.png",
          lastMessage: group.lastMessage || "Start a group chat",
          unread: group.unreadCount || 0,
          type: "group"
        })) : []
      ];

      setChats(formattedChats);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching chats:", err);
      setError("Failed to load chats. Please try again.");
      setLoading(false);
    }
  };

  const fetchMessages = async (senderId, receiverId) => {
    try {
      setLoading(true);
      const response = await fetch(`${config.API_BASE_URL}/api/messages/conversation?senderId=${senderId}&receiverId=${receiverId}`);
      const data = response.ok ? await response.json() : [];

      const formattedMessages = data.map(msg => ({
        id: msg._id,
        sender: msg.senderId === currentUserId ? "You" : chats.find(c => c.userId === msg.senderId)?.name || "User",
        content: msg.content,
        timestamp: new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isSelf: msg.senderId === currentUserId,
        isRead: msg.isRead === 1
      }));

      setMessages(formattedMessages);
      setLoading(false);

      if (receiverId === currentUserId) {
        markMessagesAsRead(senderId, currentUserId);
      }
    } catch (err) {
      console.error("Error fetching messages:", err);
      setError("Failed to load messages. Please try again.");
      setLoading(false);
    }
  };

  const markMessagesAsRead = async (senderId, receiverId) => {
    try {
      await fetch(`${config.API_BASE_URL}/api/messages/markAsRead?senderId=${senderId}&receiverId=${receiverId}`, {
        method: "PUT"
      });

      setChats(chats.map(chat => {
        if (chat.userId === senderId) {
          return { ...chat, unread: 0 };
        }
        return chat;
      }));
    } catch (err) {
      console.error("Error marking messages as read:", err);
    }
  };

  const handleChatSelect = (chatId) => {
    const selectedChat = chats.find(c => c.id === chatId);
    if (selectedChat) {
      setActiveChatId(chatId);
      setActiveUserId(selectedChat.userId);
      fetchMessages(currentUserId, selectedChat.userId);
    }
  };

  const handleBackButton = () => {
    setActiveChatId(null);
    setActiveUserId(null);
    setMessages([]);
    fetchRecentChats(currentUserId);
  };

  const handleSendMessage = async (messageContent) => {
    if (!messageContent.trim() || !activeUserId) return;

    try {
      const messageData = {
        senderId: currentUserId,
        receiverId: activeUserId,
        content: messageContent
      };

      const response = await fetch(`${config.API_BASE_URL}/api/messages/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(messageData)
      });

      if (response.status === 201) {
        const newMessage = {
          id: (await response.json())._id,
          sender: "You",
          content: messageContent,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isSelf: true,
          isRead: 0
        };

        setMessages([...messages, newMessage]);
        setChats(chats.map(chat => chat.id === activeChatId ? { ...chat, lastMessage: messageContent } : chat));
      }
    } catch (err) {
      console.error("Error sending message:", err);
      setError("Failed to send message. Please try again.");
    }
  };

  if (!currentUserId && !loading) {
    return <div className="chat-panel"><div className="error">Please log in to access the chat.</div></div>;
  }

  return (
    <div className="chat-panel">
      {loading && <div className="loading">Loading...</div>}
      {error && <div className="error">{error}</div>}
      {!loading && !error && (
        <>
          {activeChatId === null ? (
            <RecentChats chats={chats} onChatSelect={handleChatSelect} currentUser={currentUserData} />
          ) : (
            <>
              <ChatWindow chat={{ ...chats.find(c => c.id === activeChatId), messages: messages }} onBackClick={handleBackButton} currentUser={currentUserData} />
              <MessageInput onSendMessage={handleSendMessage} />
            </>
          )}
        </>
      )}
    </div>
  );
};

export default ChatPanel;
