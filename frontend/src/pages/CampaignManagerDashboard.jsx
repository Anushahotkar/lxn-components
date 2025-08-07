import React from 'react';
import PageTitle from '../components/PageTitle';
import KPI from '../components/KPI';
import ChartPlaceholder from '../components/ChartPlaceholder';
import Card from '../components/Card';
import MapIcon from '../icons/MapIcon';
import TrendingUpIcon from '../icons/TrendingUpIcon';
import PieChartIcon from '../icons/PieChartIcon';
import mockData from '../data/mockData';
// --- Specific Dashboard Pages ---

const CampaignManagerDashboard = () => (
    <div>
        <PageTitle title="Main Dashboard" subtitle="A complete overview of your campaign's performance." />
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <div className="lg:col-span-3 xl:col-span-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                <KPI title="Voter Sentiment" value={mockData.kpis.sentimentScore.value} trend={mockData.kpis.sentimentScore.trend} />
                <KPI title="Predicted Turnout" value={mockData.kpis.predictedTurnout.value} trend={mockData.kpis.predictedTurnout.trend} />
                <KPI title="Fundraising" value={mockData.kpis.fundraisingProgress.value.split(' ')[0]} trend={mockData.kpis.fundraisingProgress.trend} />
                <KPI title="Key Issue Focus" value={mockData.kpis.keyIssueFocus} trend={0} />
            </div>
            <div className="lg:col-span-3 xl:col-span-2">
                <ChartPlaceholder title="Geospatial Sentiment (Indian States)" icon={MapIcon}>
                    <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded-md flex items-center justify-center text-textMuted">
                        [Interactive Map of India Placeholder]
                    </div>
                </ChartPlaceholder>
            </div>
            <div className="lg:col-span-3 xl:col-span-2">
                <ChartPlaceholder title="Election Win Probability" icon={TrendingUpIcon}>
                    <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded-md flex items-center justify-center text-textMuted">
                        [Line Chart Placeholder]
                    </div>
                </ChartPlaceholder>
            </div>
            <div className="lg:col-span-2 xl:col-span-2">
                <Card className="p-4 md:p-6 h-full">
                    <h3 className="text-lg font-semibold text-textDark dark:text-textLight mb-4">Voter Segments</h3>
                    <div className="space-y-4">
                        {mockData.voterSegments.map(segment => (
                            <div key={segment.name}>
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-sm font-medium text-textDark dark:text-textLight">{segment.name} ({segment.count.toLocaleString('en-IN')})</span>
                                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${segment.priority === 'High' ? 'bg-pinkAccent text-white' : 'bg-gray-200 dark:bg-gray-600 text-textDark dark:text-textLight'}`}>{segment.priority} Priority</span>
                                </div>
                                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                                    <div className="bg-primaryAccent h-2.5 rounded-full" style={{ width: `${(segment.count / 2000000) * 100}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
            <div className="lg:col-span-1 xl:col-span-2">
                <ChartPlaceholder title="Public Sentiment" icon={PieChartIcon}>
                    <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded-md flex items-center justify-center text-textMuted">
                        [Pie Chart Placeholder]
                    </div>
                </ChartPlaceholder>
            </div>
        </div>
    </div>
);

export default CampaignManagerDashboard;