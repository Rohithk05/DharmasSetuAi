import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

// Mock data for chat conversations
const mockChats: { [key: string]: { clientName: string; messages: { sender: string; text: string; time: string }[] } } = {
  '1': {
    clientName: 'Sneha Reddy',
    messages: [
      { sender: 'client', text: 'Hi, just wanted to check on the status of the property documents.', time: '10:30 AM' },
      { sender: 'lawyer', text: 'Hello Sneha. I am reviewing them now and will have an update for you this afternoon.', time: '10:32 AM' },
      { sender: 'client', text: 'Great, thank you!', time: '10:33 AM' },
      { sender: 'client', text: 'Just sent over the property documents for your review.', time: '11:15 AM' }
    ]
  },
  '2': {
    clientName: 'Arjun Desai',
    messages: [
      { sender: 'client', text: 'Good morning. I had a question about the tax filing deadline.', time: 'Yesterday' },
      { sender: 'client', text: 'Can we reschedule our meeting to next week?', time: 'Yesterday' }
    ]
  },
  '3': {
    clientName: 'Meera Iyer',
    messages: [
      { sender: 'client', text: 'Thank you for the advice regarding the environmental compliance audit. It was very helpful!', time: 'Yesterday' }
    ]
  }
};

const ClientChatPage: React.FC = () => {
  const { clientId } = useParams<{ clientId: string }>();
  const { user } = useAuth();
  const chatData = clientId ? mockChats[clientId] : null;

  const [messages, setMessages] = useState(chatData?.messages || []);
  const [newMessage, setNewMessage] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to the bottom of the chat on new messages
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() === '') return;

    const message = {
      sender: 'lawyer',
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, message]);
    setNewMessage('');
  };

  if (!chatData) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold">Chat not found</h2>
        <Link to="/lawyer-dashboard" className="text-brand-secondary hover:underline">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] bg-white rounded-lg shadow-lg">
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-brand-light rounded-full flex items-center justify-center text-brand-primary font-bold text-xl">
            {chatData.clientName.charAt(0)}
          </div>
          <div>
            <h2 className="text-xl font-bold text-brand-primary">{chatData.clientName}</h2>
            <p className="text-sm text-green-600">Online</p>
          </div>
        </div>
        <Link 
            to="/lawyer-dashboard" 
            className="text-brand-secondary hover:underline text-sm font-semibold"
        >
            &larr; Back to Dashboard
        </Link>
      </div>

      {/* Messages Area */}
      <div className="flex-grow p-6 overflow-y-auto bg-brand-extralight/50">
        <div className="space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-end gap-2 ${msg.sender === 'lawyer' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-lg p-3 rounded-lg ${msg.sender === 'lawyer' ? 'bg-brand-primary text-white rounded-br-none' : 'bg-gray-200 text-brand-primary rounded-bl-none'}`}>
                <p>{msg.text}</p>
                <p className={`text-xs mt-1 ${msg.sender === 'lawyer' ? 'text-gray-300' : 'text-gray-500'}`}>{msg.time}</p>
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>
      </div>

      {/* Message Input */}
      <div className="p-4 bg-white border-t">
        <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-grow w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-secondary bg-white text-gray-900"
          />
          <button type="submit" className="bg-brand-accent text-white rounded-full p-3 hover:bg-red-700 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ClientChatPage;