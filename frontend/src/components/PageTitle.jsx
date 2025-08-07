import React from 'react';

const PageTitle = ({ title, subtitle }) => (
    <div className="mb-6">
        <h1 className="text-3xl font-bold text-textDark dark:text-textLight">{title}</h1>
        {subtitle && <p className="text-textMuted mt-1">{subtitle}</p>}
    </div>
);
export default PageTitle;
