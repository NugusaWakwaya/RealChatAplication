import React from 'react';
import ChatRoom from './components/ChatRoom';

const App = () => {
    return (
        <div>
            <h1>Chat Application</h1>
            <ChatRoom roomName="general" /> {/* Specify the room name as needed */}
        </div>
    );
};

export default App;