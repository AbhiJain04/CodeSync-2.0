const roomData = {};

function registerRoomSocket(io) {
  io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('join-room', ({ roomId, username }) => {
      socket.join(roomId);
      socket.username = username;
      socket.roomId = roomId;

      if (!roomData[roomId]) {
        roomData[roomId] = {
          code: '// Start coding here...\n',
          language: 'javascript'
        };
      }

      socket.emit('room-joined', {
        code: roomData[roomId].code,
        language: roomData[roomId].language
      });

      const clients = io.sockets.adapter.rooms.get(roomId);
      const users = [];
      clients.forEach((clientId) => {
        const clientSocket = io.sockets.sockets.get(clientId);
        if (clientSocket?.username) {
          users.push(clientSocket.username);
        }
      });
      io.to(roomId).emit('users-updated', users);

      console.log(`${username} joined room ${roomId}`);
    });

    socket.on('code-change', ({ roomId, code }) => {
      if (roomData[roomId]) {
        roomData[roomId].code = code;
      }
      socket.to(roomId).emit('code-updated', code);
    });

    socket.on('language-change', ({ roomId, language }) => {
      if (roomData[roomId]) {
        roomData[roomId].language = language;
      }
      io.to(roomId).emit('language-updated', language);
    });

    socket.on('disconnect', () => {
      const { roomId, username } = socket;
      if (roomId && username) {
        const clients = io.sockets.adapter.rooms.get(roomId);
        const users = [];
        if (clients) {
          clients.forEach((clientId) => {
            const clientSocket = io.sockets.sockets.get(clientId);
            if (clientSocket?.username) users.push(clientSocket.username);
          });
        }
        io.to(roomId).emit('users-updated', users);
        console.log(`${username} left room ${roomId}`);
      }
    });
  });
}

module.exports = registerRoomSocket;