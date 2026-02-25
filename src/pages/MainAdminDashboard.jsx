import React, { useState, useEffect } from 'react';
import { Users, Map, Globe, Shield } from 'lucide-react';
import IssueCard from '../components/IssueCard';
import { getIssues } from '../data/issues';

const StatCard = ({ title, value, icon: Icon, colorClass }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
        <div className={`p-4 rounded-xl ${colorClass} mr-5`}>
            <Icon className="w-8 h-8 text-white" />
        </div>
        <div>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">{title}</p>
            <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
    </div>
);

const MainAdminDashboard = () => {
    const [globalIssues, setGlobalIssues] = useState([]);

    useEffect(() => {
        // Main Admin sees EVERYTHING across India
        setGlobalIssues(getIssues());
    }, []);

    const criticalCount = globalIssues.filter(i => i.status === 'Pending').length;

    return (
        <div>
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-800">Super Admin Dashboard</h2>
                <p className="text-gray-500 mt-1">Global oversight of all zones, states, and operations across India.</p>
            </div>

            <div className="grid md:grid-cols-4 gap-6 mb-10">
                <StatCard title="Total Zones" value="4" icon={Globe} colorClass="bg-blue-600" />
                <StatCard title="Active States" value="29" icon={Map} colorClass="bg-purple-500" />
                <StatCard title="Total Reports" value={globalIssues.length} icon={Users} colorClass="bg-governmentTeal" />
                <StatCard title="Pending Reports" value={criticalCount} icon={Shield} colorClass="bg-red-500" />
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2 flex justify-between">
                <span>National Crisis & Report Feed</span>
            </h3>

            {globalIssues.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {globalIssues.map(issue => (
                        <IssueCard key={issue.id} issue={issue} />
                    ))}
                </div>
            ) : (
                <div className="bg-gray-50 p-8 rounded-xl text-center text-gray-500 border border-gray-100">
                    No matching global civic reports found.
                </div>
            )}
        </div>
    );
};

export default MainAdminDashboard;
