import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

function JoinRoom({ onJoin }) {
  const [roomId, setRoomId] = useState('');
  const [username, setUsername] = useState('');

  const handleCreateRoom = () => {
    const newRoomId = uuidv4();
    setRoomId(newRoomId);
  };

  const handleJoin = () => {
    if (!roomId || !username) {
      alert('Please enter both a Room ID and a username.');
      return;
    }
    onJoin({ roomId, username });
  };

  return (
    <div className="join-screen">
      <div className="join-header">
        <h1>CodeSync</h1>
        <p>Real-time collaborative code editor</p>
      </div>

      <div className="join-form">
        <div className="join-field">
          <label>Your name</label>
          <input
            type="text"
            placeholder="e.g. Aditya"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="join-field">
          <label>Room ID</label>
          <input
            type="text"
            placeholder="Paste a room ID"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
          />
        </div>

        <button className="btn-outline" onClick={handleCreateRoom}>
          Create new room
        </button>
        <button className="btn-primary" onClick={handleJoin}>
          Join room
        </button>
      </div>
    </div>
  );
}

export default JoinRoom;