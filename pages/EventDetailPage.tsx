
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { events, users as mockUsers } from '../data/mockData';

const EventDetailPage = () => {
    const { eventId } = useParams<{ eventId: string }>();
    const event = events.find(e => e.id === eventId);

    if (!event) {
        return <div className="text-center text-red-500">Event not found.</div>;
    }

    const participants = mockUsers.filter(u => event.participants.includes(u.uid));
    const creator = mockUsers.find(u => u.uid === event.createdBy);

    return (
        <div className="space-y-8">
            <div className="bg-gray-800 p-8 rounded-lg shadow-xl">
                <h1 className="text-4xl font-bold text-cyan-400">{event.title}</h1>
                <p className="text-gray-400 mt-2 text-lg">{event.description}</p>
                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4 text-gray-300">
                    <p><strong>Location:</strong> {event.location}</p>
                    <p><strong>Time:</strong> {new Date(event.time).toLocaleString()}</p>
                    <p><strong>Status:</strong> <span className="font-semibold capitalize">{event.status}</span></p>
                    <p><strong>Organizer:</strong> {creator?.displayName || 'Unknown'}</p>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-semibold text-white mb-4">Participants ({participants.length})</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {participants.map(p => (
                            <div key={p.uid} className="text-center">
                                <img src={p.avatarUrl} alt={p.displayName} className="w-16 h-16 rounded-full mx-auto" />
                                <p className="mt-2 text-sm truncate">{p.displayName}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-semibold text-white mb-4">Actions</h2>
                    <div className="flex flex-col space-y-3">
                        <button className="bg-cyan-500 text-white px-4 py-3 rounded hover:bg-cyan-600 transition">Claim a Match</button>
                        <button className="bg-gray-600 text-white px-4 py-3 rounded hover:bg-gray-700 transition">Event Chat (Coming Soon)</button>
                    </div>
                </div>
            </div>
            <Link to="/events" className="text-cyan-400 hover:underline">&larr; Back to all events</Link>
        </div>
    );
};

export default EventDetailPage;
