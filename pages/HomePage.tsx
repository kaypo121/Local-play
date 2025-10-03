
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const HomeIcon: React.FC<{ icon: React.ReactNode; text: string; to: string }> = ({ icon, text, to }) => (
    <Link to={to} className="flex flex-col items-center justify-center p-6 bg-gray-800 rounded-lg shadow-md hover:bg-gray-700 hover:shadow-cyan-500/20 transition-all transform hover:-translate-y-1">
        <div className="text-cyan-400 mb-3">{icon}</div>
        <h3 className="text-lg font-semibold text-white">{text}</h3>
    </Link>
);

const UsersIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>);
const CalendarIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>);
const ShoppingCartIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>);
const DownloadIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>);


const HomePage = () => {
    const { user } = useAuth();

    return (
        <div className="space-y-8">
            <div className="text-center p-8 bg-gray-800 rounded-lg shadow-xl">
                <h1 className="text-4xl font-bold text-white">Welcome back, <span className="text-cyan-400">{user?.displayName}!</span></h1>
                <p className="mt-2 text-lg text-gray-300">Your local gaming hub awaits. What's next?</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <HomeIcon icon={<UsersIcon />} text="Find Clans" to="/clans" />
                <HomeIcon icon={<CalendarIcon />} text="Join Events" to="/events" />
                <HomeIcon icon={<ShoppingCartIcon />} text="Marketplace" to="/marketplace" />
                <HomeIcon icon={<DownloadIcon />} text="Offline Resources" to="/resources" />
            </div>
            
            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold text-cyan-400 mb-4">Upcoming For You</h2>
                <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-gray-700 rounded">
                        <div>
                            <p className="font-semibold">Friday Night FIFA</p>
                            <p className="text-sm text-gray-400">Accra Mall</p>
                        </div>
                        <Link to="/events/e1" className="bg-cyan-500 text-white px-4 py-2 rounded hover:bg-cyan-600 transition">View</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
