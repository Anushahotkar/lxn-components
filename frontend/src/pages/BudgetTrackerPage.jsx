import React from 'react';
import PageTitle from '../components/PageTitle';
import Card from '../components/Card';
import mockData from '../data/mockData';
const BudgetTrackerPage = () => {
    const formatCurrency = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
    const spentPercentage = (mockData.budget.spent / mockData.budget.total) * 100;
    return (
        <div>
            <PageTitle title="Budget Tracker" subtitle="Monitor campaign spending against the allocated budget." />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-3">
                    <Card className="p-6">
                        <h3 className="text-lg font-semibold">Overall Budget</h3>
                        <p className="text-3xl font-bold">{formatCurrency(mockData.budget.spent)} / {formatCurrency(mockData.budget.total)}</p>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 mt-2">
                            <div className="bg-primaryAccent h-4 rounded-full" style={{ width: `${spentPercentage}%` }}></div>
                        </div>
                    </Card>
                </div>
                {mockData.budget.categories.map(cat => (
                    <Card key={cat.name} className="p-4">
                        <h4 className="font-semibold">{cat.name}</h4>
                        <p className="text-xl font-bold">{formatCurrency(cat.spent)}</p>
                        <p className="text-sm text-textMuted">/ {formatCurrency(cat.total)}</p>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2">
                            <div className="bg-secondaryAccent h-2 rounded-full" style={{ width: `${(cat.spent / cat.total) * 100}%` }}></div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default BudgetTrackerPage;