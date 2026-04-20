import RobotImage from  '../assets/robot.png';
import UserImage from '../assets/user.png'
import { useRef,useEffect } from 'react'

export function ChatMessage({ message, sender }) {
  return (
    <div className={
      sender === 'user' ? 'chat-user' : 'chat-robot'
    }>
      {sender === 'robot' && (
        <img src={RobotImage} width="45" />
      )}
      <div className="chat-text">
        {message}
      </div>
      {sender === 'user' && (
        <img src={UserImage} width="45" />
      )}
    </div>
  );
}
export function ChatMessageList({ chatMessages }) {
  const chatMessageRef = useRef(null);

  useEffect(() => {
    const containerElem = chatMessageRef.current;
    if (containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight;
    }
  }, [chatMessages]);

  return (
    <div className="chat-message-container" ref={chatMessageRef}>
      {chatMessages.map((chatmessage) => {
        return (
          <ChatMessage
            message={chatmessage.message}
            sender={chatmessage.sender}
            key={chatmessage.id}
          />
        );
      })}
    </div>
  );
}