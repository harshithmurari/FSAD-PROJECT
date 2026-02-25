import React, { useState } from 'react';
import { mockComments } from '../data/mockData';
import Modal from '../components/Modal';
import { AlertOctagon, Check, Trash2, Send } from 'lucide-react';
import { addFlaggedComment } from '../data/issues';

const ModeratorDashboard = () => {
    const [comments, setComments] = useState(mockComments);
    const [isWarningOpen, setIsWarningOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState('');

    const approveComment = (id) => {
        setComments(comments.filter(c => c.id !== id));
    };

    const deleteComment = (id, user) => {
        setComments(comments.filter(c => c.id !== id));
        setSelectedUser(user);
        setIsWarningOpen(true);
    };

    const notifyAdmin = (comment) => {
        addFlaggedComment(comment);
        setComments(comments.filter(c => c.id !== comment.id));
        alert('Reported comment sent to Administrator.');
    };

    return (
        <div>
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-800">Moderator Dashboard</h2>
                <p className="text-gray-500 mt-1">Review reported comments and maintain community standards</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 bg-red-50 flex items-center">
                    <AlertOctagon className="w-5 h-5 text-red-600 mr-2" />
                    <h3 className="text-lg font-bold text-red-900">Reported Comments</h3>
                </div>

                {comments.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                        No pending reports. Great job!
                    </div>
                ) : (
                    <ul className="divide-y divide-gray-100">
                        {comments.map(comment => (
                            <li key={comment.id} className="p-6 hover:bg-gray-50 transition">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="text-md font-semibold text-gray-900">{comment.user}</h4>
                                        <p className="text-gray-600 mt-2 bg-gray-100 p-3 rounded-lg border border-gray-200">
                                            "{comment.text}"
                                        </p>
                                        <p className="text-xs text-gray-400 mt-2">Issue ID: #{comment.issueId}</p>
                                    </div>
                                    <div className="flex space-x-2 ml-4">
                                        <button
                                            onClick={() => approveComment(comment.id)}
                                            className="p-2 text-green-600 bg-green-50 rounded-lg hover:bg-green-100 transition tooltip"
                                            title="Approve (Ignore Report)"
                                        >
                                            <Check className="w-5 h-5" />
                                        </button>
                                        <button
                                            onClick={() => notifyAdmin(comment)}
                                            className="p-2 text-orange-600 bg-orange-50 rounded-lg hover:bg-orange-100 transition tooltip"
                                            title="Notify Admin"
                                        >
                                            <Send className="w-5 h-5" />
                                        </button>
                                        <button
                                            onClick={() => deleteComment(comment.id, comment.user)}
                                            className="p-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition tooltip"
                                            title="Delete & Warn"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <Modal isOpen={isWarningOpen} onClose={() => setIsWarningOpen(false)} title="Issue Warning System">
                <div className="text-center">
                    <AlertOctagon className="w-16 h-16 text-red-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-800 mb-2">User Warning Sent</h3>
                    <p className="text-gray-600 mb-6">
                        A formal community guidelines warning has been dispatched to <strong>{selectedUser}</strong>
                        and their comment has been permanently removed.
                    </p>
                    <button
                        onClick={() => setIsWarningOpen(false)}
                        className="px-6 py-2 bg-governmentDarkB text-white rounded-lg hover:bg-blue-900 transition shadow"
                    >
                        Acknowledge
                    </button>
                </div>
            </Modal>
        </div>
    );
};

export default ModeratorDashboard;
