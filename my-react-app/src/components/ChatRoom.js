import React, { useEffect, useState } from 'react';
const ChatRoom = ({ roomName, username }) => {
    const [messages, setMessages] = useState([]);
    const [messageInput, setMessageInput] = useState('');
    const [socket, setSocket] = useState(null);

    useEffect(() => {
        const newSocket = new WebSocket(`ws://localhost:8000/ws/api/${roomName}/`);
        setSocket(newSocket);

        newSocket.onmessage = (event) => {
            const data = JSON.parse(event.data);
            setMessages((prevMessages) => [...prevMessages, data]);
        };

        return () => newSocket.close();
    }, [roomName]);

    const sendMessage = () => {
        if (socket && messageInput.trim()) {
            socket.send(JSON.stringify({ message: messageInput, username }));
            setMessageInput('');
        }
    };

    return (
        <div>
            <div>
                {messages.map((msg, index) => (
                    <div key={index}>
                        <strong>{msg.username}:</strong> {msg.message}
                    </div>
                ))}
            </div>
            <input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="Type your message here"
            />
            <button onClick={sendMessage}>Send</button>
        </div>
    );
};
export default ChatRoom;