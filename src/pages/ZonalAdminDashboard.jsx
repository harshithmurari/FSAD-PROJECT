import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Shield, AlertCircle, FileText, Activity } from 'lucide-react';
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

const ZonalAdminDashboard = () => {
    const { user } = useAuth();
    const zone = user?.zone || 'Unknown';
    const [zoneIssues, setZoneIssues] = useState([]);

    useEffect(() => {
        const allIssues = getIssues();
        const matchingIssues = allIssues.filter(i => i.zone === zone);
        setZoneIssues(matchingIssues);
    }, [zone]);

    const activeReports = zoneIssues.filter(i => i.status === 'Pending' || i.status === 'In Progress').length;
    const resIssues = zoneIssues.filter(i => i.status === 'Resolved').length;

    return (
        <div>
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-800">{zone} Zone Command Center</h2>
                <p className="text-gray-500 mt-1">Manage operations and analytics only for {zone} India.</p>
            </div>

            <div className="grid md:grid-cols-4 gap-6 mb-10">
                <StatCard title="Zone Jurisdiction" value="Active" icon={Shield} colorClass="bg-blue-600" />
                <StatCard title="Active Zone Reports" value={activeReports} icon={AlertCircle} colorClass="bg-yellow-500" />
                <StatCard title="Resolved Issues" value={resIssues} icon={FileText} colorClass="bg-green-500" />
                <StatCard title="Efficiency Track" value="Operational" icon={Activity} colorClass="bg-governmentTeal" />
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2 flex justify-between">
                <span>Zonal Civic Reports</span>
            </h3>

            {zoneIssues.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {zoneIssues.map(issue => (
                        <IssueCard key={issue.id} issue={issue} />
                    ))}
                </div>
            ) : (
                <div className="bg-gray-50 p-8 rounded-xl text-center text-gray-500 border border-gray-100">
                    No matching civic reports found for {zone} zone.
                </div>
            )}
        </div>
    );
};

export default ZonalAdminDashboard;
