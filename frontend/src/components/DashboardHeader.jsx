import React from 'react';
import MenuIcon from '../icons/MenuIcon';
import ThemeToggle from './ThemeToggle';
import UserMenu from './UserMenu';

const DashboardHeader = ({ userRole, setPage, user, darkMode, setDarkMode, toggleSidebar }) => {
    return (
        <header className="bg-white dark:bg-cardDark p-4 flex justify-between items-center border-b border-borderLight dark:border-borderDark sticky top-0 z-30">
            <div className="flex items-center">
                <button onClick={toggleSidebar} className="md:hidden mr-4 p-2">
                    <MenuIcon className="w-6 h-6 text-textDark dark:text-textLight" />
                </button>
                <div className="hidden md:block">
                    <h1 className="text-xl font-bold text-textDark dark:text-textLight">LXN Intelligence</h1>
                    <p className="text-sm text-textMuted">{userRole} Dashboard</p>
                </div>
            </div>
            <div className="flex items-center space-x-4">
                <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
                <UserMenu user={user} setPage={setPage} />
            </div>
        </header>
    );
};

export default DashboardHeader;
