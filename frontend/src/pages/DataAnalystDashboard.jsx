import React from 'react';
import PageTitle from '../components/PageTitle';
import Card from '../components/Card';
import ChartPlaceholder from '../components/ChartPlaceholder';
import BarChartIcon from '../icons/BarChartIcon';
import LineChartIcon from '../icons/LineChartIcon';
import mockData from '../data/mockData';
const DataAnalystDashboard = () => (
     <div>
        <PageTitle title="Analyst Dashboard" subtitle="Advanced tools for deep-dive analysis and model building." />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-3">
                <Card className="p-4 md:p-6">
                    <h3 className="text-lg font-semibold text-textDark dark:text-textLight mb-4">Custom Query Builder</h3>
                    <textarea className="w-full h-32 p-2 bg-gray-100 dark:bg-gray-800 border border-borderLight dark:border-borderDark rounded-md focus:outline-none focus:ring-2 focus:ring-primaryAccent font-mono text-sm" placeholder="e.g., SELECT voter_id FROM voter_file WHERE state = 'Karnataka' AND age BETWEEN 18 AND 25;"></textarea>
                    <button className="mt-2 bg-primaryAccent text-black hover:text-gray-500 font-bold py-2 px-4 rounded-lg hover:opacity-90 transition-colors">Run Query</button>
                </Card>
            </div>
            <ChartPlaceholder title="Voter Age Distribution" icon={BarChartIcon}>
                <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded-md flex items-center justify-center text-textMuted">[Histogram Placeholder]</div>
            </ChartPlaceholder>
            <ChartPlaceholder title="Sentiment vs. Income Correlation" icon={LineChartIcon}>
                <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded-md flex items-center justify-center text-textMuted">[Scatter Plot Placeholder]</div>
            </ChartPlaceholder>
            <Card className="p-4 md:p-6">
                <h3 className="text-lg font-semibold text-textDark dark:text-textLight mb-4">Data Sources</h3>
                <ul className="space-y-2">
                    <li className="flex items-center justify-between"><span className="text-textMuted">Electoral Roll Data</span><span className="text-sm text-secondaryAccent font-medium">Validated</span></li>
                    <li className="flex items-center justify-between"><span className="text-textMuted">Census Data (2011)</span><span className="text-sm text-secondaryAccent font-medium">Validated</span></li>
                    <li className="flex items-center justify-between"><span className="text-textMuted">Donor List (Internal)</span><span className="text-sm text-secondaryAccent font-medium">Validated</span></li>
                    <li className="flex items-center justify-between"><span className="text-textMuted">Social Media API</span><span className="text-sm text-yellow-500 font-medium">Connected</span></li>
                </ul>
            </Card>
        </div>
    </div>
);

export default DataAnalystDashboard;