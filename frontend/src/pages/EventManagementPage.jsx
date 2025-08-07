import React from 'react';
import PageTitle from '../components/PageTitle';
import Card from '../components/Card';
import mockData from '../data/mockData';
const EventManagementPage = () => (
    <div>
        <PageTitle title="Event Management" subtitle="Schedule and manage campaign events." />
        <Card>
            <ul className="divide-y divide-borderLight dark:divide-borderDark">
                {mockData.events.map(event => (
                     <li key={event.id} className="p-4">
                        <p className="font-semibold text-lg">{event.name}</p>
                        <p className="text-sm text-textMuted">{event.date} at {event.location}</p>
                        <p className="text-sm">Expected Attendees: {event.attendees.toLocaleString('en-IN')}</p>
                    </li>
                ))}
            </ul>
        </Card>
    </div>
);

export default EventManagementPage;