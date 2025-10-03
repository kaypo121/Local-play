
import React from 'react';
import { resources as mockResources } from '../data/mockData';
import type { Resource } from '../types';
import { useAuth } from '../contexts/AuthContext';

const VideoIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>);
const FileTextIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>);
const MicIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>);
const DownloadIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>);

const ResourceIcon = ({ type }: { type: Resource['type'] }) => {
    switch (type) {
        case 'video': return <VideoIcon />;
        case 'pdf': return <FileTextIcon />;
        case 'audio': return <MicIcon />;
        default: return <FileTextIcon />;
    }
};

const ResourceItem: React.FC<{ resource: Resource }> = ({ resource }) => {
    const { user } = useAuth();
    const isDownloaded = user?.downloads.includes(resource.id);

    const handleDownload = () => {
        alert(`Simulating download for "${resource.title}". This would work offline via PWA caching.`);
    };

    return (
        <div className="bg-gray-800 p-4 rounded-lg flex items-center justify-between shadow-md">
            <div className="flex items-center gap-4">
                <div className="text-cyan-400">
                    <ResourceIcon type={resource.type} />
                </div>
                <div>
                    <h3 className="font-semibold text-white">{resource.title}</h3>
                    <p className="text-sm text-gray-400">{(resource.sizeBytes / 1024 / 1024).toFixed(2)} MB</p>
                </div>
            </div>
            <button
                onClick={handleDownload}
                disabled={isDownloaded}
                className={`flex items-center gap-2 px-4 py-2 rounded text-sm font-semibold transition ${
                    isDownloaded
                        ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                        : 'bg-cyan-600 text-white hover:bg-cyan-700'
                }`}
            >
                <DownloadIcon />
                {isDownloaded ? 'Downloaded' : 'Download'}
            </button>
        </div>
    );
};


const ResourcesPage = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-white">Offline Resources</h1>
            <p className="text-gray-400">Download crash-courses and replays when you have data (e.g., at school) and access them anywhere, anytime.</p>
            
            <div className="space-y-4">
                {mockResources.map(resource => (
                    <ResourceItem key={resource.id} resource={resource} />
                ))}
            </div>
        </div>
    );
};

export default ResourcesPage;
