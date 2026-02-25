import React, { useState, useEffect } from 'react';
import IssueCard from '../components/IssueCard';
import { getIssues } from '../data/issues';
import { PlusCircle, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const PoliticianDashboard = () => {
    const { user } = useAuth();
    const [issues, setIssues] = useState([]);
    const [filterCategory, setFilterCategory] = useState('');
    const [filterStatus, setFilterStatus] = useState('');

    useEffect(() => {
        // Politicians ONLY see issues strictly logged within their assigned STATE
        const allIssues = getIssues();
        const myConstituencyIssues = allIssues.filter(i =>
            i.state.toLowerCase().replace(/\s+/g, '') === user.state.toLowerCase().replace(/\s+/g, '')
        );
        setIssues(myConstituencyIssues);
    }, [user.state]);

    const filteredIssues = issues.filter(issue => {
        if (filterCategory && issue.category !== filterCategory) return false;
        if (filterStatus && issue.status !== filterStatus) return false;
        return true;
    });

    return (
        <div>
            <div className="flex justify-between items-center mb-8 flex-wrap">
                <div>
                    <h2 className="text-3xl font-bold text-gray-800">{user.constituency} Representative Hub</h2>
                    <p className="text-gray-500 mt-1">Reviewing civic reports filed by citizens across {user.state}.</p>
                </div>
                <button className="flex items-center px-4 py-2 mt-4 md:mt-0 bg-governmentDarkB text-white font-medium rounded-lg shadow hover:bg-blue-900 transition">
                    <PlusCircle className="w-5 h-5 mr-2" />
                    Launch Initiative
                </button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <Search className="w-5 h-5 mr-2 text-governmentTeal" /> Filter Reports
                </h3>
                <div className="flex gap-4">
                    <select
                        className="p-3 border rounded-lg bg-gray-50 flex-1 outline-none text-gray-700"
                        value={filterCategory}
                        onChange={(e) => setFilterCategory(e.target.value)}
                    >
                        <option value="">All Categories</option>
                        <option value="Roads">Roads</option>
                        <option value="Water Supply">Water Supply</option>
                        <option value="Electricity">Electricity</option>
                        <option value="Sanitation">Sanitation</option>
                        <option value="Public Safety">Public Safety</option>
                        <option value="Other">Other</option>
                    </select>

                    <select
                        className="p-3 border rounded-lg bg-gray-50 flex-1 outline-none text-gray-700"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option value="">All Statuses</option>
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                    </select>
                </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2 flex justify-between">
                <span>Citizen Reports</span>
                <span className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-semibold self-center">
                    Total: {filteredIssues.length}
                </span>
            </h3>

            {filteredIssues.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredIssues.map(issue => (
                        <IssueCard key={issue.id} issue={issue} />
                    ))}
                </div>
            ) : (
                <div className="bg-gray-50 p-8 rounded-xl text-center text-gray-500 border border-gray-100">
                    No matching civic reports found for {user.state}.
                </div>
            )}
        </div>
    );
};

export default PoliticianDashboard;
