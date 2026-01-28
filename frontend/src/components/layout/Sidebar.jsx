import React from 'react';
import { NavLink } from 'react-router-dom';
import { Activity, BarChart2, History, Twitter, Moon, Sun, Hash } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const Sidebar = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <aside className="w-64 fixed h-full bg-white dark:bg-night border-r border-classic-border dark:border-dark-border z-10 hidden md:flex flex-col transition-colors duration-300">
            <div className="p-8 border-b border-classic-border dark:border-dark-border flex items-center space-x-3">
                <div className="bg-brand-primary dark:bg-brand-primary-dark p-2 transition-colors">
                    <Twitter className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-lg font-bold font-serif text-ink-black dark:text-starlight tracking-wide uppercase transition-colors">Public Mood</h1>
            </div>

            <nav className="flex-1 py-6 space-y-1">
                <div className="text-[10px] text-gray-400 dark:text-moonlight font-bold uppercase tracking-widest pl-6 mb-4">Navigation</div>

                <NavLink
                    to="/"
                    className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                    <BarChart2 className="w-4 h-4" />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink
                    to="/topic"
                    className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                    <Hash className="w-4 h-4" />
                    <span>Topic Trends</span>
                </NavLink>

                <NavLink
                    to="/analyze"
                    className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                    <Activity className="w-4 h-4" />
                    <span>Analysis Studio</span>
                </NavLink>

                <NavLink
                    to="/history"
                    className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                    <History className="w-4 h-4" />
                    <span>Archive</span>
                </NavLink>
            </nav>

            <div className="p-6 border-t border-classic-border dark:border-dark-border space-y-4">
                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    className="w-full flex items-center justify-between p-3 rounded-none border border-classic-border dark:border-dark-border hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors group"
                >
                    <span className="text-xs font-bold uppercase tracking-widest text-ink-light dark:text-moonlight group-hover:text-ink-black dark:group-hover:text-starlight">
                        {theme === 'light' ? 'Light Mode' : 'Dark Mode'}
                    </span>
                    {theme === 'light' ? <Sun className="w-4 h-4 text-orange-500" /> : <Moon className="w-4 h-4 text-blue-400" />}
                </button>

                <div className="bg-paper dark:bg-slate-800 border border-classic-border dark:border-dark-border p-4 transition-colors">
                    <h4 className="font-serif text-xs font-bold text-ink-light dark:text-moonlight uppercase tracking-wider">System Status</h4>
                    <div className="flex items-center space-x-2 mt-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                        <span className="text-xs text-ink-light dark:text-moonlight font-mono">ONLINE</span>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
