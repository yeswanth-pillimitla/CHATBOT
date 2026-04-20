import { useState } from 'react'
import { Chatbot } from 'supersimpledev';


export function ChatInput({ setChatMessages }) {
  const [inputText,setInputText]=useState('');

  function saveInputText(event){
    setInputText(event.target.value);
  }
  function sendMessage() {
    if (inputText.trim() === '') return;

    const userMessage = {
      message: inputText,
      sender: 'user',
      id: crypto.randomUUID(),
    };

    setChatMessages((prevMessages) => {
      const newMessages = [...prevMessages, userMessage];
      const response = Chatbot.getResponse(inputText);
      
      return [
        ...newMessages,
        {
          message: response,
          sender: 'robot',
          id: crypto.randomUUID(),
        }
      ];
    });

    setInputText('');
  }
  return (
    <div className="search-send-div">
      <input 
        placeholder="Send a message to Chatbot" 
        size="30" 
        className="search-bar"
        onChange={saveInputText}
        value={inputText}
      />
      <button
        className="send-button"
        onClick={sendMessage}
      >
        Send
      </button>
    </div>
  );
}
