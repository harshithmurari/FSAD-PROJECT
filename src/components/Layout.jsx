import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { useAuth } from '../context/AuthContext';

const Layout = () => {
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-governmentLight font-sans overflow-hidden flex flex-col">
            <Navbar />
            <div className="flex flex-1 pt-16 h-[calc(100vh-4rem)]">
                {user && <Sidebar />}
                <main className={`flex-1 overflow-y-auto w-full p-4 sm:p-6 lg:p-8 ${user ? 'md:ml-64' : ''}`}>
                    <div className="max-w-7xl mx-auto pb-12">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Layout;
