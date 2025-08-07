import React from 'react';
import PageTitle from '../components/PageTitle';
import Card from '../components/Card';
import mockData from '../data/mockData';

const SentimentAndMediaPage = () => (
    <div>
        <PageTitle title="Sentiment & Media Monitoring" subtitle="Real-time tracking of the public conversation." />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Live Media Feed</h3>
                    <ul className="space-y-4 max-h-96 overflow-y-auto">
                        {mockData.sentimentAnalysis.mediaFeed.map((item, index) => (
                            <li key={index} className={`border-l-4 pl-4 ${item.sentiment === 'positive' ? 'border-secondaryAccent' : item.sentiment === 'negative' ? 'border-pinkAccent' : 'border-gray-400'}`}>
                                <p className="font-bold">{item.source}</p>
                                <p className="text-sm text-textMuted">{item.text}</p>
                            </li>
                        ))}
                    </ul>
                </Card>
            </div>
            <div>
                <Card className="p-6 mb-6">
                    <h3 className="text-lg font-semibold mb-4">Top Positive Keywords</h3>
                    <div className="flex flex-wrap gap-2">
                        {mockData.sentimentAnalysis.keywords.positive.map(kw => <span key={kw} className="bg-secondaryAccent bg-opacity-20 text-secondaryAccent text-sm font-medium px-3 py-1 rounded-full">{kw}</span>)}
                    </div>
                </Card>
                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Top Negative Keywords</h3>
                    <div className="flex flex-wrap gap-2">
                        {mockData.sentimentAnalysis.keywords.negative.map(kw => <span key={kw} className="bg-pinkAccent bg-opacity-20 text-pinkAccent text-sm font-medium px-3 py-1 rounded-full">{kw}</span>)}
                    </div>
                </Card>
            </div>
        </div>
    </div>
);

export default SentimentAndMediaPage;