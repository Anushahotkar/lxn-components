import React from 'react';
import PageTitle from '../components/PageTitle';
import Card from '../components/Card';
const DataManagementPage = () => (
     <div>
        <PageTitle title="Data Management" subtitle="Tools for model building and data validation." />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Custom Model Builder</h3>
                <p className="text-textMuted mb-4">Use our visual editor to build and train custom prediction models.</p>
                <button className="w-full bg-primaryAccent text-black hover:text-gray-500 font-bold py-2 px-4 rounded-lg">Launch Model Builder</button>
            </Card>
             <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Data Validation Log</h3>
                <ul className="space-y-2 text-sm">
                    <li className="flex justify-between"><span>Electoral Roll Q3 2024</span><span className="text-secondaryAccent">Validated</span></li>
                    <li className="flex justify-between"><span>Social Media Stream</span><span className="text-secondaryAccent">Validated (0.1% error)</span></li>
                    <li className="flex justify-between"><span>New Donor List</span><span className="text-pinkAccent">Failed (Schema Mismatch)</span></li>
                </ul>
            </Card>
        </div>
    </div>
);

export default DataManagementPage;