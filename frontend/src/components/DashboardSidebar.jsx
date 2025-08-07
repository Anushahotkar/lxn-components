import React from 'react';
import Logo from './Logo';
import XIcon from '../icons/XIcon';
import BarChartIcon from '../icons/BarChartIcon';
import UsersIcon from '../icons/UsersIcon';
import TargetIcon from '../icons/TargetIcon';
import TrendingUpIcon from '../icons/TrendingUpIcon';
import MapIcon from '../icons/MapIcon';
import FileTextIcon from '../icons/FileTextIcon';
import SunIcon from '../icons/SunIcon';
import CheckIcon from '../icons/CheckIcon';
import DownloadIcon from '../icons/DownloadIcon';
import DollarSignIcon from '../icons/DollarSignIcon';
import BriefcaseIcon from '../icons/BriefcaseIcon';
import CalendarIcon from '../icons/CalendarIcon';
import TvIcon from '../icons/TvIcon';
import MicIcon from '../icons/MicIcon';
import PieChartIcon from '../icons/PieChartIcon';
import LineChartIcon from "../icons/LineChartIcon";

const DashboardSidebar = ({ userRole, activeScreen, setActiveScreen, isOpen, setIsOpen }) => {
    const navItems = {
        'Campaign Manager': ['Dashboard', 'Budget Tracker', 'Competitor Analysis', 'Event Management', 'Ad Campaigns', 'Voter Analytics', 'Campaign Strategy', 'Sentiment', 'Predictions', 'Reports', 'Internal Comms'],
        'Candidate': ['Dashboard', 'Daily Briefing', 'Speeches', 'Constituency Deep Dive', 'Endorsements', 'Media Appearances', 'Sentiment', 'Media Highlights'],
        'Data Analyst': ['Dashboard', 'Data Pipeline', 'Model Performance', 'Geospatial Analysis', 'Voter Journey', 'Data Export', 'Voter Analytics', 'Custom Models', 'Data Validation'],
        'Field Organizer': ['Dashboard', 'Volunteer Management', 'GOTV Dashboard', 'Polling Booths', 'Issue Reporting', 'Resource Center', 'Canvassing Maps', 'Voter Lists'],
        'Communications Director': ['Dashboard', 'Press Releases', 'Social Media Planner', 'Crisis Management', 'Influencer Outreach', 'A/B Test Results', 'Sentiment', 'Media Monitoring', 'Messaging'],
    };

    const icons = {
        'Dashboard': <BarChartIcon />, 'Voter Analytics': <UsersIcon />, 'Campaign Strategy': <TargetIcon />, 'Sentiment': <TrendingUpIcon />, 'Predictions': <TrendingUpIcon />, 'Reports': <FileTextIcon />, 'Media Highlights': <SunIcon />, 'Custom Models': <BarChartIcon />, 'Data Validation': <CheckIcon />, 'Canvassing Maps': <MapIcon />, 'Voter Lists': <FileTextIcon />, 'Media Monitoring': <SunIcon />, 'Messaging': <FileTextIcon />,
        'Budget Tracker': <DollarSignIcon />, 'Competitor Analysis': <UsersIcon />, 'Event Management': <CalendarIcon />, 'Ad Campaigns': <TvIcon />, 'Internal Comms': <MicIcon />,
        'Daily Briefing': <SunIcon />, 'Speeches': <FileTextIcon />, 'Constituency Deep Dive': <MapIcon />, 'Endorsements': <CheckIcon />, 'Media Appearances': <TvIcon />,
        'Data Pipeline': <LineChartIcon />, 'Model Performance': <TrendingUpIcon />, 'Geospatial Analysis': <MapIcon />, 'Voter Journey': <UsersIcon />, 'Data Export': <DownloadIcon />,
        'Volunteer Management': <UsersIcon />, 'GOTV Dashboard': <BarChartIcon />, 'Polling Booths': <MapIcon />, 'Issue Reporting': <FileTextIcon />, 'Resource Center': <BriefcaseIcon />,
        'Press Releases': <FileTextIcon />, 'Social Media Planner': <CalendarIcon />, 'Crisis Management': <TrendingUpIcon />, 'Influencer Outreach': <UsersIcon />, 'A/B Test Results': <PieChartIcon />,
    };
    
    const sidebarContent = (
        <>
            <div className="flex justify-between items-center p-4 border-b border-borderLight dark:border-borderDark">
                <Logo />
                <button onClick={() => setIsOpen(false)} className="md:hidden"><XIcon className="w-6 h-6" /></button>
            </div>
            <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100vh-65px)]">
                {(navItems[userRole] || []).map(item => (
                    <button
                        key={item}
                        onClick={() => { setActiveScreen(item); setIsOpen(false); }}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-colors text-left ${item === activeScreen ? 'bg-blue-600 text-white' : 'text-textMuted hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-textDark dark:hover:text-textLight'}`}
                    >
                        {icons[item]}
                        <span>{item}</span>
                    </button>
                ))}
            </nav>
        </>
    );

    return (
        <>
            {/* Mobile Sidebar */}
            <div className={`fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsOpen(false)}></div>
            <aside className={`fixed top-0 left-0 h-full w-64 bg-white dark:bg-cardDark shadow-lg z-50 transform transition-transform md:hidden ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                {sidebarContent}
            </aside>

            {/* Desktop Sidebar */}
            <aside className="w-64 bg-white dark:bg-cardDark border-r border-borderLight dark:border-borderDark hidden md:block flex-shrink-0">
                 {sidebarContent}
            </aside>
        </>
    );
};

export default DashboardSidebar;