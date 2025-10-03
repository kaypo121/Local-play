
import React, { useState } from 'react';
import { listings as mockListings } from '../data/mockData';
import type { Listing } from '../types';

const ListingCard: React.FC<{ listing: Listing }> = ({ listing }) => (
    <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden group">
        <img src={listing.images[0]} alt={listing.title} className="w-full h-48 object-cover group-hover:opacity-80 transition-opacity" />
        <div className="p-4">
            <h3 className="text-lg font-bold text-white truncate">{listing.title}</h3>
            <p className="text-sm text-gray-400 capitalize">{listing.category}</p>
            <div className="flex justify-between items-center mt-4">
                <p className="text-xl font-semibold text-cyan-400">GH₵ {listing.price.toFixed(2)}</p>
                <button className="bg-cyan-600 text-white text-sm font-bold py-1 px-3 rounded hover:bg-cyan-700 transition-colors">
                    View
                </button>
            </div>
        </div>
    </div>
);

const MarketplacePage = () => {
    const [listings] = useState<Listing[]>(mockListings);
    
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white">Marketplace</h1>
                {/* <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Create Listing</button> */}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {listings.map(listing => (
                    <ListingCard key={listing.id} listing={listing} />
                ))}
            </div>
        </div>
    );
};

export default MarketplacePage;
