
import React, { useState } from 'react';
import { listings as mockListings, users as mockUsers } from '../data/mockData';
import type { Listing, User } from '../types';

const AdminPage = () => {
    const [listings, setListings] = useState(mockListings);
    const [users, setUsers] = useState(mockUsers);

    const removeListing = (id: string) => {
        setListings(listings.filter(l => l.id !== id));
    };

    const banUser = (uid: string) => {
        alert(`User with UID ${uid} has been banned. (Simulation)`);
        setUsers(users.filter(u => u.uid !== uid));
    };

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>

            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Manage Listings</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-700">
                                <th className="p-2">Title</th>
                                <th className="p-2">Seller ID</th>
                                <th className="p-2">Price</th>
                                <th className="p-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {listings.map((listing: Listing) => (
                                <tr key={listing.id} className="border-b border-gray-700 hover:bg-gray-700">
                                    <td className="p-2">{listing.title}</td>
                                    <td className="p-2">{listing.sellerId}</td>
                                    <td className="p-2">GH₵ {listing.price.toFixed(2)}</td>
                                    <td className="p-2">
                                        <button onClick={() => removeListing(listing.id)} className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700">Remove</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Manage Users</h2>
                 <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-700">
                                <th className="p-2">Display Name</th>
                                <th className="p-2">Email</th>
                                <th className="p-2">Role</th>
                                <th className="p-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user: User) => (
                                <tr key={user.uid} className="border-b border-gray-700 hover:bg-gray-700">
                                    <td className="p-2">{user.displayName}</td>
                                    <td className="p-2">{user.email}</td>
                                    <td className="p-2">{user.role}</td>
                                    <td className="p-2">
                                        <button onClick={() => banUser(user.uid)} className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 disabled:bg-gray-500" disabled={user.role === 'admin'}>Ban</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminPage;
