import React from 'react';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
    return (
        <div className="flex min-h-screen bg-paper dark:bg-night text-ink-black dark:text-starlight transition-colors duration-300">
            <Sidebar />
            <div className="flex-1 md:ml-64 transition-all">
                <main className="p-8 max-w-7xl mx-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
