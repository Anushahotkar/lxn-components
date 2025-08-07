import React, { useState } from 'react';
import PageTitle from '../components/PageTitle';
import Card from '../components/Card';
import mockData from '../data/mockData';
// --- NEW CONTENT PAGES ---

const VoterAnalyticsPage = () => {
    const [filteredVoters, setFilteredVoters] = useState(mockData.voterList);
    return (
        <div>
            <PageTitle title="Voter Analytics & Segmentation" subtitle="Explore, filter, and segment voter data." />
            <Card className="mb-6 p-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <input type="text" placeholder="Search by Name or ID..." className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-800 border border-borderLight dark:border-borderDark rounded-lg" />
                    <select className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-800 border border-borderLight dark:border-borderDark rounded-lg"><option>All Constituencies</option><option>Bangalore South</option><option>Mumbai North</option></select>
                    <select className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-800 border border-borderLight dark:border-borderDark rounded-lg"><option>All Segments</option><option>First-time Voter</option><option>Urban Swing Voter</option></select>
                    <button className="bg-primaryAccent text-black hover:text-gray-500 font-bold py-2 px-4 rounded-lg">Filter</button>
                </div>
            </Card>
            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b border-borderLight dark:border-borderDark">
                            <tr>
                                <th className="p-4">Voter ID</th>
                                <th className="p-4">Name</th>
                                <th className="p-4">Age</th>
                                <th className="p-4">Constituency</th>
                                <th className="p-4">AI Segment</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredVoters.map(voter => (
                                <tr key={voter.id} className="border-b border-borderLight dark:border-borderDark">
                                    <td className="p-4 font-mono text-sm">{voter.id}</td>
                                    <td className="p-4 font-semibold">{voter.name}</td>
                                    <td className="p-4">{voter.age}</td>
                                    <td className="p-4">{voter.constituency}</td>
                                    <td className="p-4"><span className="px-2 py-1 text-xs rounded-full bg-primaryAccent bg-opacity-20 text-primaryAccent">{voter.segment}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default VoterAnalyticsPage;