import React from 'react';
import PageTitle from '../components/PageTitle';
import Card from '../components/Card';
import mockData from '../data/mockData';
const VolunteerManagementPage = () => (
    <div>
        <PageTitle title="Volunteer Management" subtitle="Onboard, manage, and communicate with your team." />
        <Card>
             <table className="w-full text-left">
                <thead className="border-b">
                    <tr><th className="p-4">ID</th><th className="p-4">Name</th><th className="p-4">Assigned Area</th><th className="p-4">Hours Logged</th><th className="p-4">Status</th></tr>
                </thead>
                <tbody>
                    {mockData.volunteers.map(vol => (
                        <tr key={vol.id} className="border-b">
                            <td className="p-4 font-mono text-sm">{vol.id}</td>
                            <td className="p-4 font-semibold">{vol.name}</td>
                            <td className="p-4">{vol.area}</td>
                            <td className="p-4">{vol.hours}</td>
                            <td className="p-4"><span className={`px-2 py-1 text-xs rounded-full ${vol.status === 'Active' ? 'bg-green-200 text-green-800' : 'bg-gray-200 text-gray-800'}`}>{vol.status}</span></td>
                        </tr>
                    ))}
                </tbody>
             </table>
        </Card>
    </div>
);

export default VolunteerManagementPage;