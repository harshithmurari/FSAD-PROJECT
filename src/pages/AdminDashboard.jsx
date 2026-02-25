import React, { useState, useEffect } from 'react';
import { mockUsers, mockAnalytics } from '../data/mockData';
import { Users, AlertCircle, CheckCircle, Flag } from 'lucide-react';
import { getFlaggedComments, deleteFlaggedComment } from '../data/issues';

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

const AdminDashboard = () => {
    const [users, setUsers] = useState(mockUsers);
    const [flaggedComments, setFlaggedComments] = useState([]);

    useEffect(() => {
        setFlaggedComments(getFlaggedComments());
    }, []);

    const handleRoleChange = (id, newRole) => {
        setUsers(users.map(u => u.id === id ? { ...u, role: newRole } : u));
    };

    const handleDeleteFlaggedComment = (id) => {
        deleteFlaggedComment(id);
        setFlaggedComments(flaggedComments.filter(c => c.id !== id));
    };

    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h2>

            <div className="grid md:grid-cols-3 gap-6 mb-10">
                <StatCard title="Total Users" value={mockAnalytics.totalUsers} icon={Users} colorClass="bg-blue-500" />
                <StatCard title="Total Issues" value={mockAnalytics.totalIssues} icon={AlertCircle} colorClass="bg-governmentTeal" />
                <StatCard title="Resolved Issues" value={mockAnalytics.resolvedIssues} icon={CheckCircle} colorClass="bg-green-500" />
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800">User Management</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 text-gray-500 text-sm uppercase tracking-wider">
                                <th className="p-4 font-medium border-b">ID</th>
                                <th className="p-4 font-medium border-b">Name</th>
                                <th className="p-4 font-medium border-b">Email</th>
                                <th className="p-4 font-medium border-b">Role</th>
                                <th className="p-4 font-medium border-b text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {users.map(user => (
                                <tr key={user.id} className="hover:bg-gray-50 transition">
                                    <td className="p-4 text-gray-600">#{user.id}</td>
                                    <td className="p-4 font-medium text-gray-900">{user.name}</td>
                                    <td className="p-4 text-gray-600">{user.email}</td>
                                    <td className="p-4 text-gray-600">
                                        <span className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium border border-gray-200">
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <select
                                            value={user.role}
                                            onChange={(e) => handleRoleChange(user.id, e.target.value)}
                                            className="text-sm border border-gray-300 rounded-lg py-1.5 px-3 focus:outline-none focus:ring-2 focus:ring-governmentTeal"
                                        >
                                            <option value="Citizen">Citizen</option>
                                            <option value="Politician">Politician</option>
                                            <option value="Admin">Admin</option>
                                            <option value="Moderator">Moderator</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mt-8">
                <div className="px-6 py-4 border-b border-gray-100 bg-orange-50 flex items-center">
                    <Flag className="w-5 h-5 text-orange-600 mr-2" />
                    <h3 className="text-lg font-bold text-orange-900">Moderator Escalations (Flagged Comments)</h3>
                </div>
                {flaggedComments.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                        No flagged comments currently require administrative attention.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 text-gray-500 text-sm uppercase tracking-wider">
                                    <th className="p-4 font-medium border-b">User</th>
                                    <th className="p-4 font-medium border-b">Comment</th>
                                    <th className="p-4 font-medium border-b">Issue ID</th>
                                    <th className="p-4 font-medium border-b text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {flaggedComments.map(comment => (
                                    <tr key={comment.id} className="hover:bg-gray-50 transition">
                                        <td className="p-4 font-medium text-gray-900">{comment.user}</td>
                                        <td className="p-4 text-gray-600">"{comment.text}"</td>
                                        <td className="p-4 text-gray-600">#{comment.issueId}</td>
                                        <td className="p-4 text-right">
                                            <button
                                                onClick={() => handleDeleteFlaggedComment(comment.id)}
                                                className="px-4 py-2 bg-red-50 text-red-600 rounded-lg border border-red-200 hover:bg-red-100 transition font-medium text-sm"
                                            >
                                                Dismiss & Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
