import React from 'react';
import PageTitle from '../components/PageTitle';
import Card from '../components/Card';
import mockData from '../data/mockData';
const CompetitorAnalysisPage = () => (
    <div>
        <PageTitle title="Competitor Analysis" subtitle="Track opponent performance and strategy." />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockData.competitors.map(comp => (
                <Card key={comp.name} className="p-6">
                    <h3 className="text-xl font-bold mb-4">{comp.name}</h3>
                    <div className="space-y-2">
                        <div className="flex justify-between"><span>Sentiment Score:</span><span className="font-semibold">{comp.sentiment}</span></div>
                        <div className="flex justify-between"><span>Key Issue:</span><span className="font-semibold">{comp.key_issue}</span></div>
                        <div className="flex justify-between"><span>Media Mentions (24h):</span><span className="font-semibold">{comp.media_mentions}</span></div>
                    </div>
                </Card>
            ))}
        </div>
    </div>
);

export default CompetitorAnalysisPage;