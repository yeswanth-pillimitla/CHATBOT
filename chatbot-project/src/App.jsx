import { useState } from 'react'
import { ChatInput } from './components/ChatInput.jsx';
import { ChatMessageList } from './components/ChatMessage.jsx';
import './App.css'



function App() {
  const [chatMessages, setChatMessages] = useState([]);
  return (
    <div className="app-container">
      <ChatMessageList 
        chatMessages={chatMessages}
      />
      <ChatInput 
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App
