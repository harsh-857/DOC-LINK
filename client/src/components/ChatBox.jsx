import { useState, useEffect, useRef } from 'react';
import { Send, X } from 'lucide-react';
import Button from './ui/Button';

const ChatBox = ({ socket, roomId, userName, onClose }) => {
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef(null);

    useEffect(() => {
        if (!socket) return;

        socket.on('receive_chat_message', (data) => {
            setMessages((prev) => [...prev, data]);
        });

        return () => {
            socket.off('receive_chat_message');
        };
    }, [socket]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const sendMessage = (e) => {
        e.preventDefault();
        if (newMessage.trim() === '') return;

        const messageData = {
            room: roomId,
            author: userName,
            message: newMessage,
            time: new Date().toLocaleTimeString().slice(0, 5) // HH:MM
        };

        socket.emit('send_chat_message', messageData);
        setMessages((prev) => [...prev, messageData]);
        setNewMessage('');
    };

    return (
        <div className="flex flex-col h-full bg-slate-50">
            {/* Header */}
            <div className="px-6 py-4 bg-white border-b border-slate-200 flex justify-between items-center shadow-sm">
                <h3 className="font-bold text-slate-800">In-Call Messages</h3>
                <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                    <X size={20} />
                </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {messages.length === 0 && (
                    <div className="text-center text-slate-400 text-sm mt-10">
                        No messages yet. Start the conversation!
                    </div>
                )}
                {messages.map((msg, index) => {
                    const isMe = msg.author === userName;
                    return (
                        <div
                            key={index}
                            className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                        >
                            <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm shadow-sm ${isMe
                                    ? 'bg-primary text-white rounded-br-none'
                                    : 'bg-white text-slate-800 border border-slate-100 rounded-bl-none'
                                }`}>
                                <p>{msg.message}</p>
                            </div>
                            <span className="text-[10px] text-slate-400 mt-1 px-1">
                                {isMe ? 'You' : msg.author} • {msg.time}
                            </span>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={sendMessage} className="p-4 bg-white border-t border-slate-200">
                <div className="flex gap-2">
                    <input
                        type="text"
                        className="flex-1 px-4 py-2 bg-slate-100 border-none rounded-full focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                    />
                    <Button
                        type="submit"
                        size="sm"
                        className="rounded-full w-10 h-10 p-0 flex items-center justify-center bg-primary hover:bg-primary-dark"
                        disabled={!newMessage.trim()}
                    >
                        <Send size={16} />
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default ChatBox;
