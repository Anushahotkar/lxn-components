import React from 'react';
import PageTitle from '../components/PageTitle';
import Card from '../components/Card';
import mockData from '../data/mockData';
const AdCampaignsPage = () => (
    <div>
        <PageTitle title="Ad Campaign Performance" subtitle="Monitor the performance of your digital and print ad campaigns." />
        <Card>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="border-b">
                        <tr>
                            <th className="p-4">Campaign Name</th>
                            <th className="p-4">Platform</th>
                            <th className="p-4">Impressions</th>
                            <th className="p-4">Clicks</th>
                            <th className="p-4">CTR</th>
                            <th className="p-4">Spend (INR)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mockData.adCampaigns.map(ad => (
                            <tr key={ad.id} className="border-b">
                                <td className="p-4 font-semibold">{ad.name}</td>
                                <td className="p-4">{ad.platform}</td>
                                <td className="p-4">{ad.impressions.toLocaleString('en-IN')}</td>
                                <td className="p-4">{ad.clicks ? ad.clicks.toLocaleString('en-IN') : 'N/A'}</td>
                                <td className="p-4">{ad.ctr}</td>
                                <td className="p-4">{ad.spend.toLocaleString('en-IN')}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    </div>
);

export default AdCampaignsPage;