
import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { clans } from '../data/mockData';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
    const { user } = useAuth();

    if (!user) {
        return <div>Loading profile...</div>;
    }

    const userClan = clans.find(c => c.id === user.clanId);

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-gray-800 rounded-lg shadow-xl p-8">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                    <img className="w-32 h-32 rounded-full border-4 border-cyan-400" src={user.avatarUrl} alt="Profile" />
                    <div className="text-center md:text-left">
                        <h1 className="text-4xl font-bold text-white">{user.displayName}</h1>
                        <p className="text-gray-400 mt-1">{user.email}</p>
                        {userClan && (
                            <p className="mt-2">
                                Member of <Link to={`/clans/${userClan.id}`} className="font-semibold text-cyan-400 hover:underline">{userClan.name}</Link>
                            </p>
                        )}
                         <div className="mt-4 flex justify-center md:justify-start gap-2 flex-wrap">
                            {user.skills.map(skill => (
                                <span key={skill} className="bg-gray-700 text-cyan-300 text-xs font-medium px-3 py-1 rounded-full">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-8 border-t border-gray-700 pt-8">
                    <h2 className="text-2xl font-bold text-white mb-4">My Activity</h2>
                     <div className="space-y-4">
                        <p className="text-gray-400">Activity feed coming soon...</p>
                        {/* Example item */}
                        <div className="bg-gray-700 p-4 rounded-md">
                            <p>You joined the event: <span className="font-semibold text-cyan-400">Friday Night FIFA</span></p>
                        </div>
                     </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
