import React from 'react';
import PageTitle from '../components/PageTitle';
import Card from '../components/Card';
import ChartPlaceholder from '../components/ChartPlaceholder';
import MapIcon from '../icons/MapIcon';
import mockData from '../data/mockData';
const FieldOrganizerDashboard = () => (
    <div>
        <PageTitle title="Field Organizer Dashboard" subtitle="Tools for Get-Out-The-Vote (GOTV) efforts." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
                <ChartPlaceholder title="Optimized Canvassing Routes" icon={MapIcon}>
                    <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded-md flex items-center justify-center text-textMuted">[Interactive Map with Routes Placeholder]</div>
                </ChartPlaceholder>
            </div>
            <div>
                <Card className="p-4 md:p-6 h-full">
                    <h3 className="text-lg font-semibold text-textDark dark:text-textLight mb-4">Route Progress</h3>
                    <div className="space-y-4">
                        {mockData.canvassingRoutes.map(route => (
                            <div key={route.id}>
                                <div className="flex justify-between text-sm font-medium mb-1"><span className="text-textDark dark:text-textLight">{route.area}</span><span className="text-primaryAccent">{route.completion}%</span></div>
                                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5"><div className="bg-primaryAccent h-2.5 rounded-full" style={{ width: `${route.completion}%` }}></div></div>
                                <p className="text-xs text-textMuted mt-1">{route.volunteers} volunteers assigned</p>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
        <Card className="mt-6 p-4 md:p-6">
            <h3 className="text-lg font-semibold text-textDark dark:text-textLight mb-4">Log Volunteer Interaction</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input type="text" placeholder="Voter ID" className="px-3 py-2 bg-gray-100 dark:bg-gray-800 border border-borderLight dark:border-borderDark rounded-md"/>
                <select className="px-3 py-2 bg-gray-100 dark:bg-gray-800 border border-borderLight dark:border-borderDark rounded-md"><option>Contacted</option><option>Not Home</option><option>Refused</option></select>
                <button className="bg-secondaryAccent text-black hover:text-gray-500 font-bold py-2 px-4 rounded-lg hover:opacity-90 transition-colors">Log Interaction</button>
            </div>
        </Card>
    </div>
);

export default FieldOrganizerDashboard;