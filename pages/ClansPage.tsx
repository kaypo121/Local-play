
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { clans as mockClans } from '../data/mockData';
import type { Clan } from '../types';

const ClanCard: React.FC<{ clan: Clan }> = ({ clan }) => (
    <div className="bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col justify-between hover:border-cyan-500 border-2 border-transparent transition-all">
        <div>
            <h3 className="text-xl font-bold text-cyan-400">{clan.name}</h3>
            <p className="text-gray-400 mt-2 text-sm">{clan.description}</p>
            <p className="text-gray-500 mt-4 text-xs">Members: {clan.members.length}</p>
        </div>
        <Link to={`/clans/${clan.id}`} className="mt-4 text-center bg-cyan-600 text-white font-bold py-2 px-4 rounded hover:bg-cyan-700 transition-colors">
            View Clan
        </Link>
    </div>
);

const ClansPage = () => {
    const [clans] = useState<Clan[]>(mockClans);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredClans = clans.filter(clan =>
        clan.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white">Clans</h1>
                {/* <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Create Clan</button> */}
            </div>
            
            <input
                type="text"
                placeholder="Search for a clan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredClans.map(clan => (
                    <ClanCard key={clan.id} clan={clan} />
                ))}
            </div>
        </div>
    );
};

export default ClansPage;
