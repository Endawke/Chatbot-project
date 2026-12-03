import { useState} from 'react';
import {ChatInput} from './components/ChatInput';
import {ChatMessages} from './components/ChatMessages'
import './App.css'

function App() {
            const [chatMessages, setChatMessages] = useState([{
            message:'Hello Chatbot' ,
            sender: 'user',
            id: 'id1'
        }, {
            message:'Hello! How can I help you?',
            sender: 'robot',
            id: 'id2'
        }, {
            message:'Can you give me todays day?',
            sender:'user',
            id: 'id3'
        }, {
            message:'Today is september 27',
            sender:'robot',
            id: 'id4'
        }, {
            message:'What about flip a coin?',
            sender:'user',
            id: 'id5'
        }, {
            message:'Sure! You get tail!',
            sender:'robot',
            id: 'id6'
        }]); 

        
            return(
                <div className = "app-container">
                    
                    <ChatMessages 
                        chatMessages = {chatMessages}
                    />

                    <ChatInput 
                        chatMessages = {chatMessages}
                        setChatMessages = {setChatMessages}
                    />
                </div>
            )
        }


export default App
