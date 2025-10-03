
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { clans, users as mockUsers, messages as mockMessages } from '../data/mockData';
import type { User, Message } from '../types';
import { useAuth } from '../contexts/AuthContext';

const ClanDetailPage = () => {
    const { clanId } = useParams<{ clanId: string }>();
    const { user: currentUser } = useAuth();
    const clan = clans.find(c => c.id === clanId);
    
    const [messages, setMessages] = useState<Message[]>(mockMessages);
    const [newMessage, setNewMessage] = useState('');

    if (!clan) {
        return <div className="text-center text-red-500">Clan not found.</div>;
    }

    const members = mockUsers.filter(u => clan.members.includes(u.uid));
    const owner = mockUsers.find(u => u.uid === clan.ownerId);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim() === '' || !currentUser) return;
        
        const msg: Message = {
            id: `m${Date.now()}`,
            from: currentUser.uid,
            text: newMessage.trim(),
            createdAt: new Date().toISOString(),
        };
        setMessages([...messages, msg]);
        setNewMessage('');
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
                <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h1 className="text-3xl font-bold text-cyan-400">{clan.name}</h1>
                    <p className="text-gray-400 mt-2">{clan.description}</p>
                </div>
                <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-semibold text-white mb-4">Members ({members.length})</h2>
                    <ul className="space-y-3">
                        {members.map((member: User) => (
                            <li key={member.uid} className="flex items-center space-x-3">
                                <img src={member.avatarUrl} alt={member.displayName} className="w-10 h-10 rounded-full" />
                                <span>{member.displayName} {member.uid === owner?.uid && <span className="text-xs text-cyan-400">(Owner)</span>}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            
            <div className="lg:col-span-2 bg-gray-800 p-6 rounded-lg shadow-lg flex flex-col h-[70vh]">
                <h2 className="text-xl font-semibold text-white mb-4 border-b border-gray-700 pb-2">Clan Chat</h2>
                <div className="flex-grow overflow-y-auto pr-2 space-y-4">
                    {messages.map(msg => {
                        const sender = mockUsers.find(u => u.uid === msg.from);
                        const isCurrentUser = sender?.uid === currentUser?.uid;
                        return (
                            <div key={msg.id} className={`flex items-end gap-2 ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
                                {!isCurrentUser && <img src={sender?.avatarUrl} className="w-8 h-8 rounded-full" />}
                                <div className={`max-w-xs md:max-w-md p-3 rounded-lg ${isCurrentUser ? 'bg-cyan-600 text-white' : 'bg-gray-700'}`}>
                                    {!isCurrentUser && <p className="text-xs font-bold text-cyan-400">{sender?.displayName}</p>}
                                    <p>{msg.text}</p>
                                    <p className="text-xs text-gray-400 mt-1 text-right">{new Date(msg.createdAt).toLocaleTimeString()}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
                <form onSubmit={handleSendMessage} className="mt-4 flex gap-2">
                    <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type your message..."
                        className="flex-grow p-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                    <button type="submit" className="bg-cyan-500 text-white px-6 py-2 rounded-lg hover:bg-cyan-600 transition">Send</button>
                </form>
            </div>
        </div>
    );
};

export default ClanDetailPage;
