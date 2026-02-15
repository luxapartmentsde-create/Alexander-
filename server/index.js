const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const cors = require('cors');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] }
});

app.use(cors());
app.use(express.static(path.join(__dirname, '..', 'client', 'build')));

const USERS = [
  { id: 1, name: 'Alexander', color: '#FF6B6B' },
  { id: 2, name: 'Maria', color: '#4ECDC4' },
  { id: 3, name: 'Leon', color: '#45B7D1' },
  { id: 4, name: 'Sophie', color: '#96CEB4' },
  { id: 5, name: 'Maximilian', color: '#FFEAA7' }
];

const messages = [];
const onlineUsers = new Map();

io.on('connection', (socket) => {
  console.log('Verbindung hergestellt:', socket.id);

  socket.emit('users', USERS);
  socket.emit('message-history', messages);
  socket.emit('online-users', Array.from(onlineUsers.values()));

  socket.on('join', (userId) => {
    const user = USERS.find(u => u.id === userId);
    if (!user) return;

    // Prevent duplicate logins
    for (const [sid, u] of onlineUsers.entries()) {
      if (u.id === userId) {
        io.to(sid).emit('kicked');
        onlineUsers.delete(sid);
      }
    }

    onlineUsers.set(socket.id, user);
    io.emit('online-users', Array.from(onlineUsers.values()));

    const joinMsg = {
      id: Date.now(),
      type: 'system',
      text: `${user.name} ist dem Chat beigetreten`,
      timestamp: new Date().toISOString()
    };
    messages.push(joinMsg);
    io.emit('message', joinMsg);
  });

  socket.on('send-message', (data) => {
    const user = onlineUsers.get(socket.id);
    if (!user) return;

    const msg = {
      id: Date.now() + Math.random(),
      type: 'chat',
      userId: user.id,
      userName: user.name,
      userColor: user.color,
      text: data.text.slice(0, 1000),
      timestamp: new Date().toISOString()
    };
    messages.push(msg);
    if (messages.length > 200) messages.shift();
    io.emit('message', msg);
  });

  socket.on('typing', () => {
    const user = onlineUsers.get(socket.id);
    if (user) {
      socket.broadcast.emit('user-typing', user.name);
    }
  });

  socket.on('stop-typing', () => {
    socket.broadcast.emit('user-stop-typing');
  });

  socket.on('disconnect', () => {
    const user = onlineUsers.get(socket.id);
    if (user) {
      onlineUsers.delete(socket.id);
      io.emit('online-users', Array.from(onlineUsers.values()));

      const leaveMsg = {
        id: Date.now(),
        type: 'system',
        text: `${user.name} hat den Chat verlassen`,
        timestamp: new Date().toISOString()
      };
      messages.push(leaveMsg);
      io.emit('message', leaveMsg);
    }
  });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'client', 'build', 'index.html'));
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Chat-Server läuft auf Port ${PORT}`);
});
