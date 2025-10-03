
import React from 'react';
import { Link } from 'react-router-dom';
import { events as mockEvents } from '../data/mockData';
import type { Event } from '../types';

const CalendarIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>);
const MapPinIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>);

const EventCard: React.FC<{ event: Event }> = ({ event }) => (
    <div className="bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col justify-between hover:scale-105 transition-transform">
        <div>
            <span className={`text-xs font-bold uppercase px-2 py-1 rounded-full ${event.status === 'upcoming' ? 'bg-green-500 text-white' : 'bg-gray-600 text-gray-300'}`}>
                {event.status}
            </span>
            <h3 className="text-xl font-bold text-cyan-400 mt-3">{event.title}</h3>
            <p className="text-gray-400 mt-2 text-sm flex-grow">{event.description}</p>
        </div>
        <div className="mt-4 space-y-2 text-sm text-gray-300">
             <div className="flex items-center gap-2">
                <CalendarIcon />
                <span>{new Date(event.time).toLocaleDateString()} at {new Date(event.time).toLocaleTimeString()}</span>
            </div>
            <div className="flex items-center gap-2">
                <MapPinIcon />
                <span>{event.location}</span>
            </div>
        </div>
        <Link to={`/events/${event.id}`} className="mt-6 text-center bg-cyan-600 text-white font-bold py-2 px-4 rounded hover:bg-cyan-700 transition-colors">
            Event Details
        </Link>
    </div>
);

const EventsPage = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-white">Events & Tournaments</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockEvents.map(event => (
                    <EventCard key={event.id} event={event} />
                ))}
            </div>
        </div>
    );
};

export default EventsPage;
