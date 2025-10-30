import { useState } from 'react'
import { Chatbot } from 'supersimpledev'
import './ChatInput.css'

export function ChatInputComponent({chatMessages, setChatMessages}) {
    const [inputText, setInputText] = useState("");
  
    function saveInputText(event) {
        setInputText(event.target.value);
    };
  
    async function sendMessage() {
        const inputtedText = inputText;
        setInputText("");
        
        setChatMessages([...chatMessages,{
            message: inputtedText,
            sender: "user"
        },{
            message: "loading",
            sender: "robot"
        }]);
  
        const response = await Chatbot.getResponseAsync(inputtedText);
  
        setChatMessages(prevMessages => [...prevMessages.slice(0, -1),{
            message: response,
            sender: "robot"
        }]);
    
    };
  
    function keyDown(event) {
        if (event.key === 'Enter') {
            sendMessage();
        } else if (event.key === 'Escape') {
            setInputText("");
        }
    };

    function clearChat() {
        setChatMessages([]);
        localStorage.removeItem("chatMessages");
    }
  
    return (
        <div className="js-chat-input" style={{display: "flex", flexDirection: "row", justifyContent: "center"}}>
            <input 
            type="text" 
            placeholder="Enter your message" 
            value={inputText}
            onChange={saveInputText}
            onKeyDown={keyDown}
            />
            <button onClick={sendMessage}>Send</button>
            <button onClick={clearChat}>Clear</button>
        </div>
    );
  }