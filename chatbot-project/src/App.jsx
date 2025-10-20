import { useState, useEffect } from 'react'
import {ChatInputComponent} from './components/ChatInput'
import {ChatMessagesComponent, WelcomeMessageComponent} from './components/ChatMessages'
import './App.css'

function App() {
  const [chatMessages, setChatMessages] = useState(JSON.parse(localStorage.getItem("chatMessages")) || []);

  useEffect(() => {
    localStorage.setItem("chatMessages", JSON.stringify(chatMessages));
  }, [chatMessages]);

  return (
      <div className="app-container">
          <ChatInputComponent chatMessages={chatMessages} setChatMessages={setChatMessages}/>
          <WelcomeMessageComponent chatMessages={chatMessages}/>
          <ChatMessagesComponent chatMessages={chatMessages}/>
      </div>
  )
}

export default App
