import robotProfilePicture from '../images/robot.png';
import userProfilePicture from '../images/user.png';
import './ChatMessage.css'



export function ChatMessage(props) {
            const {message, sender} = props;
            return(
                <div className = {sender === 
                    'user'?'chat-message-user':
                    'chat-message-robot'}>
                    {sender === 'robot' && 
                        <img src= {robotProfilePicture}
                        className = "chat-message-profile"/>}
                    <div className = "chat-message-text">
                      {message}
                    </div>
                    {sender === 'user' && 
                        <img src= {userProfilePicture} 
                        className = "chat-message-profile"/>}
                </div>
            );
        }