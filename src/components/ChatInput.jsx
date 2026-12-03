import { useState} from 'react';
import {Chatbot} from 'supersimpledev';
import './ChatInput.css'

export function ChatInput({chatMessages, setChatMessages}) {
            const [inputText, setInputText] = useState('');
            function InputText(event) {
                setInputText(event.target.value);
            }

            function SendMessage() {
                const newChatMessage = [
                ...chatMessages,
                {
                    message: inputText,
                    sender: 'user',
                    id: crypto.randomUUID()
                }
            ]
                setChatMessages(newChatMessage);

            const response = Chatbot.getResponse(inputText);
            setChatMessages([
                ...newChatMessage,
                {
                    message: response,
                    sender: 'robot',
                    id: crypto.randomUUID()
                }
            ]);
            setInputText('');
            }
            return(
            <div className = "chat-input-container">
                <input placeholder="Send a message to a bot" 
                    className = "input-class"
                    onChange = {InputText}
                    value = {inputText}
                size="30"/>
                <button
                className = "send-button"
                    onClick= {SendMessage}
                >Send</button>
            </div>
            );
        }