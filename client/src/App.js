import React, { useState, useEffect, useRef, useCallback } from 'react';
import { io } from 'socket.io-client';
import './App.css';

const SERVER_URL = window.location.hostname === 'localhost'
  ? 'http://localhost:3001'
  : window.location.origin;

function App() {
  const [socket, setSocket] = useState(null);
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typingUser, setTypingUser] = useState(null);
  const [showSidebar, setShowSidebar] = useState(false);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    const s = io(SERVER_URL);
    setSocket(s);
    return () => s.disconnect();
  }, []);

  useEffect(() => {
    if (!socket) return;

    socket.on('users', setUsers);
    socket.on('message-history', setMessages);
    socket.on('message', (msg) => setMessages((prev) => [...prev, msg]));
    socket.on('online-users', setOnlineUsers);
    socket.on('user-typing', (name) => {
      setTypingUser(name);
      clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => setTypingUser(null), 2000);
    });
    socket.on('user-stop-typing', () => setTypingUser(null));
    socket.on('kicked', () => {
      setCurrentUser(null);
      setMessages([]);
    });

    return () => socket.removeAllListeners();
  }, [socket]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const joinChat = useCallback((user) => {
    setCurrentUser(user);
    socket.emit('join', user.id);
  }, [socket]);

  const sendMessage = useCallback((e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || !socket) return;
    socket.emit('send-message', { text });
    socket.emit('stop-typing');
    setInput('');
  }, [input, socket]);

  const handleInputChange = useCallback((e) => {
    setInput(e.target.value);
    if (socket) {
      socket.emit('typing');
      clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => socket.emit('stop-typing'), 1500);
    }
  }, [socket]);

  const formatTime = (ts) => {
    const d = new Date(ts);
    return d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
  };

  // Login screen
  if (!currentUser) {
    return (
      <div className="login-screen">
        <div className="login-container">
          <div className="login-icon">💬</div>
          <h1>Chat App</h1>
          <p>Wähle deinen Namen</p>
          <div className="user-list">
            {users.map((user) => (
              <button
                key={user.id}
                className="user-button"
                style={{ '--user-color': user.color }}
                onClick={() => joinChat(user)}
              >
                <span className="avatar" style={{ background: user.color }}>
                  {user.name[0]}
                </span>
                {user.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Chat screen
  return (
    <div className="chat-app">
      {/* Header */}
      <header className="chat-header">
        <button className="menu-btn" onClick={() => setShowSidebar(!showSidebar)}>
          ☰
        </button>
        <div className="header-info">
          <h2>Gruppenchat</h2>
          <span className="online-count">{onlineUsers.length} online</span>
        </div>
        <button className="logout-btn" onClick={() => { socket.disconnect(); setCurrentUser(null); setSocket(io(SERVER_URL)); }}>
          ✕
        </button>
      </header>

      {/* Sidebar */}
      <div className={`sidebar ${showSidebar ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h3>Teilnehmer</h3>
          <button onClick={() => setShowSidebar(false)}>✕</button>
        </div>
        <div className="sidebar-users">
          {users.map((user) => {
            const isOnline = onlineUsers.some((u) => u.id === user.id);
            return (
              <div key={user.id} className="sidebar-user">
                <span className="avatar small" style={{ background: user.color }}>
                  {user.name[0]}
                </span>
                <span className="sidebar-name">{user.name}</span>
                <span className={`status-dot ${isOnline ? 'online' : ''}`} />
              </div>
            );
          })}
        </div>
      </div>
      {showSidebar && <div className="overlay" onClick={() => setShowSidebar(false)} />}

      {/* Messages */}
      <div className="messages-container">
        {messages.map((msg) => {
          if (msg.type === 'system') {
            return (
              <div key={msg.id} className="system-message">
                {msg.text}
              </div>
            );
          }
          const isOwn = msg.userId === currentUser.id;
          return (
            <div key={msg.id} className={`message ${isOwn ? 'own' : ''}`}>
              {!isOwn && (
                <span className="avatar tiny" style={{ background: msg.userColor }}>
                  {msg.userName[0]}
                </span>
              )}
              <div className="bubble-wrapper">
                {!isOwn && <span className="sender-name" style={{ color: msg.userColor }}>{msg.userName}</span>}
                <div className="bubble" style={isOwn ? { background: currentUser.color + '33', borderColor: currentUser.color } : {}}>
                  <span className="text">{msg.text}</span>
                  <span className="time">{formatTime(msg.timestamp)}</span>
                </div>
              </div>
            </div>
          );
        })}
        {typingUser && (
          <div className="typing-indicator">
            <span>{typingUser} tippt</span>
            <span className="dots"><span>.</span><span>.</span><span>.</span></span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form className="input-bar" onSubmit={sendMessage}>
        <input
          type="text"
          placeholder="Nachricht schreiben..."
          value={input}
          onChange={handleInputChange}
          maxLength={1000}
          autoFocus
        />
        <button type="submit" disabled={!input.trim()}>
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path fill="currentColor" d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
          </svg>
        </button>
      </form>
    </div>
  );
}

export default App;
