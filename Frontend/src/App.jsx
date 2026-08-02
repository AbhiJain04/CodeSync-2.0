import { useState, useEffect } from 'react';
import JoinRoom from './components/JoinRoom';
import socket from './services/socket';
import Editor from './components/Editor';
import Sidebar from './components/Sidebar';
import Output from './components/Output';

function App() {
  const [roomInfo, setRoomInfo] = useState(null);
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [users, setUsers] = useState([]);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    socket.on('room-joined', ({ code, language }) => {
      setCode(code);
      setLanguage(language);
    });

    socket.on('code-updated', (newCode) => {
      setCode(newCode);
    });

    socket.on('language-updated', (newLanguage) => {
      setLanguage(newLanguage);
    });

    socket.on('users-updated', (userList) => {
      setUsers(userList);
    });

    return () => {
      socket.off('room-joined');
      socket.off('code-updated');
      socket.off('users-updated');
      socket.off('language-updated');
    };
  }, []);

  const handleUserJoin = ({ roomId, username }) => {
    socket.emit('join-room', { roomId, username });
    setRoomInfo({ roomId, username });
  };

  if (!roomInfo) {
    return <JoinRoom onJoin={handleUserJoin} />;
  }

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput('Running...');

    try{
      const response = await fetch('http://localhost:5000/execute', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({code, language})
      });

      const data = await response.json();
      setOutput(data.output);
    }
    catch (error){
      setOutput('❌ Failed to reach the server: ' + error.message);
    }
    finally{
      setIsRunning(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>CodeSync</h1>
        <span className="room-id">Room: {roomInfo.roomId}</span>
      </header>

      <div className="main-content">
        <Sidebar
          language={language}
          users={users}
          onLanguageChange={(newLang) => {
            setLanguage(newLang);
            socket.emit('language-change', { roomId: roomInfo.roomId, language: newLang });
          }}
        />

        <div className="editor-area">
          <Editor
            code={code}
            language={language}
            onCodeChange={(newCode) => {
              setCode(newCode);
              socket.emit('code-change', { roomId: roomInfo.roomId, code: newCode });
            }}
          />
          <Output output={output} onRun={handleRunCode} isRunning={isRunning} />
        </div>
      </div>
    </div>
  );
}

export default App;