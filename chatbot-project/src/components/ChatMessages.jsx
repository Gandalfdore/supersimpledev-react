import { useRef, useEffect } from 'react'
import dayjs from 'dayjs'
import robotImg from '../assets/robotImg.png'
import userImg from '../assets/userImg.png'
import spinnerGif from '../assets/spinnerGif.gif'
import './ChatMessages.css'


function ChatMessageSingleComponent({sender, message}) {
    let img;
    let time = dayjs().format('h:mma');
    
    // Render spinner if message is "loading", otherwise render the message
    const displayMessage = message === "loading" 
        ? <img style={{width: "40px", height: "40px", margin: "-10px"}} src={spinnerGif} alt="loading"/>
        : message;
    
    if (sender === "user") {
        img = userImg
        return (
            <div className="js-chat-message-right">
                <p className="js-chat-message-text left">{displayMessage} <span className="js-chat-message-time">{time}</span></p> 
                <img className="js-chat-message-img" src={img} alt="placeholder" />
            </div>)
    } else if (sender === "robot") {
        img = robotImg
        return (
            <div className="js-chat-message-left">
                <img className="js-chat-message-img" src={img} alt="placeholder" /> 
                <p className="js-chat-message-text right"> {displayMessage} <span className="js-chat-message-time">{time}</span></p>
            </div>)
    }
  }
  
  export function ChatMessagesComponent({chatMessages}) {
    // custom hook
    const chatMessagesContainerRef = useAutoScroll({param: chatMessages});
    return (
        <div className="js-chat-messages-container" ref={chatMessagesContainerRef}>  
            {chatMessages.map((chatMessage, index) => {
                return (
                    <ChatMessageSingleComponent key={index} message={chatMessage.message} sender={chatMessage.sender} />
                );
            })}
        </div>
    )
  };
  
  export function WelcomeMessageComponent({chatMessages}) {
    if (chatMessages.length === 0) {
        return (
            <div className="js-welcome-message-container" 
            style={{display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center"}}>
                <p style={{fontSize: "16px", fontWeight: "bold"}}>Welcome to the chatbot project!</p>
            </div>
        )
    }
  };

  function useAutoScroll({param}) {
    const chatMessagesContainerRef = useRef(null);
  
    // when the array chatMessages changes, this function will be called
    useEffect(() => {
        const containerElem = chatMessagesContainerRef.current;
        if (containerElem) {
            containerElem.scrollTop = containerElem.scrollHeight;
        }
        // chatMessagesContainerRef.current.scrollTop = chatMessagesContainerRef.current.scrollHeight;
    }, [param]);
  
    return chatMessagesContainerRef;
  };