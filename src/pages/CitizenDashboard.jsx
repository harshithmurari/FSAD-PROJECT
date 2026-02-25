import React, { useState } from 'react';
import IssueCard from '../components/IssueCard';
import Modal from '../components/Modal';
import { getIssues, addIssue } from '../data/issues';
import { PlusCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const CitizenDashboard = () => {
    const { user } = useAuth();
    const [issues, setIssues] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTitle, setNewTitle] = useState('');
    const [newDesc, setNewDesc] = useState('');
    const [newCategory, setNewCategory] = useState('Roads');

    React.useEffect(() => {
        const allIssues = getIssues();
        const myIssues = allIssues.filter(i => i.reportedBy?.email === user?.email);
        setIssues(myIssues);
    }, [user]);

    const submitIssue = (e) => {
        e.preventDefault();
        const issue = {
            id: Date.now(),
            title: newTitle,
            description: newDesc,
            status: 'Pending',
            category: newCategory,
            address: 'Added dynamically',
            zone: user?.zone,
            state: user?.state,
            reportedBy: {
                email: user?.email,
                mobile: "Unknown"
            },
            role: "CIVILIAN",
            createdAt: new Date().toISOString(),
            comments: []
        };
        addIssue(issue);
        setIssues([issue, ...issues]);
        setNewTitle('');
        setNewDesc('');
        setIsModalOpen(false);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800">Citizen Dashboard</h2>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center px-5 py-2.5 bg-governmentTeal text-white font-medium rounded-lg shadow hover:bg-teal-700 transition"
                >
                    <PlusCircle className="w-5 h-5 mr-2" />
                    Report New Issue
                </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {issues.map((issue) => (
                    <IssueCard key={issue.id} issue={issue} />
                ))}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Report a New Issue">
                <form onSubmit={submitIssue} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Issue Title</label>
                        <input
                            type="text"
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-governmentTeal"
                            required
                            placeholder="e.g. Broken streetlight"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea
                            rows="4"
                            value={newDesc}
                            onChange={(e) => setNewDesc(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-governmentTeal"
                            required
                            placeholder="Describe the issue in detail..."
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <select
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-governmentTeal"
                        >
                            <option value="Roads">Roads</option>
                            <option value="Water Supply">Water Supply</option>
                            <option value="Electricity">Electricity</option>
                            <option value="Sanitation">Sanitation</option>
                            <option value="Public Safety">Public Safety</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div className="flex justify-end pt-4">
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="mr-3 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-governmentDarkB text-white rounded-lg hover:bg-blue-900 transition shadow"
                        >
                            Submit Issue
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default CitizenDashboard;
