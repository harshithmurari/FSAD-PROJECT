import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getIssues, updateIssueStatus, addIssueComment, deleteIssue } from '../data/issues';
import StatusBadge from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, User, MessageCircle, Send, MapPin, Trash2, AlertOctagon } from 'lucide-react';

const IssueDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [issue, setIssue] = useState(null);
    const [newComment, setNewComment] = useState('');

    useEffect(() => {
        const issues = getIssues();
        const found = issues.find(i => i.id === parseInt(id));
        setIssue(found);
    }, [id]);

    if (!issue) return <div className="text-center py-20 text-xl text-gray-500">Retrieving secure record... or Issue not found.</div>;

    const isAdmin = user && ['MAIN_ADMIN', 'ZONAL_ADMIN'].includes(user.role);
    const isModerator = user && user.role === 'MODERATOR';
    const isPolitician = user && user.role === 'POLITICIAN';
    const canChangeStatus = isPolitician;

    const handleDelete = () => {
        if (window.confirm("Are you sure you want to delete this issue? This action cannot be undone.")) {
            deleteIssue(issue.id);
            navigate(-1);
        }
    };

    const handleNotifyAdmin = () => {
        const notifyLog = {
            id: Date.now(),
            user: "Moderator System",
            role: "SYSTEM",
            text: `[FLAGGED] Moderator ${user.name} has flagged this issue for Admin review.`
        };
        addIssueComment(issue.id, notifyLog);
        setIssue(prev => ({
            ...prev,
            comments: [...(prev.comments || []), notifyLog]
        }));
        alert("Admin has been notified for this issue.");
    };

    const handleStatusChange = (e) => {
        const newStatus = e.target.value;
        const previousStatus = issue.status;
        setIssue({ ...issue, status: newStatus });

        // Push update to DB locally
        updateIssueStatus(issue.id, newStatus);

        // Optional log the change automatically in comments as system audit
        if (previousStatus !== newStatus) {
            const systemLog = {
                id: Date.now(),
                user: "System Audit",
                role: "SYSTEM",
                text: `${user.name} (${user.role}) changed status from [${previousStatus}] to [${newStatus}].`
            };
            addIssueComment(issue.id, systemLog);
            setIssue(prev => ({
                ...prev,
                comments: [...(prev.comments || []), systemLog]
            }));
        }
    };

    const handleReplySubmit = (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        const newCommentObj = {
            id: Date.now(),
            user: user.name,
            role: user.role,
            text: newComment
        };

        addIssueComment(issue.id, newCommentObj);

        setIssue(prev => ({
            ...prev,
            comments: [...(prev.comments || []), newCommentObj]
        }));

        setNewComment('');
    };

    return (
        <div className="max-w-4xl mx-auto">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center text-governmentDarkB hover:text-governmentTeal mb-6 transition font-medium"
            >
                <ArrowLeft className="w-5 h-5 mr-2" /> Back
            </button>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
                <div className="p-8 border-b border-gray-100">
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                            <span className="text-xs font-bold bg-gray-100 text-gray-500 px-3 py-1 rounded-full mb-3 inline-block uppercase tracking-wider">
                                {issue.category}
                            </span>
                            <h1 className="text-3xl font-extrabold text-gray-900">{issue.title}</h1>
                        </div>
                        <div className="flex items-center space-x-3 ml-4">
                            {!canChangeStatus && <StatusBadge status={issue.status} />}
                            {canChangeStatus && (
                                <select
                                    value={issue.status}
                                    onChange={handleStatusChange}
                                    className={`text-sm border-2 rounded-lg py-1.5 px-3 font-semibold outline-none focus:ring-4 transition cursor-pointer 
                                        ${issue.status === 'Resolved' ? 'bg-green-50 text-green-700 border-green-200 focus:ring-green-100' :
                                            issue.status === 'In Progress' ? 'bg-yellow-50 text-yellow-700 border-yellow-200 focus:ring-yellow-100' :
                                                'bg-red-50 text-red-700 border-red-200 focus:ring-red-100'
                                        }`}
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Resolved">Resolved</option>
                                </select>
                            )}
                        </div>
                    </div>

                    <div className="flex space-x-4 mb-4">
                        {isAdmin && (
                            <button
                                onClick={handleDelete}
                                className="flex items-center px-4 py-2 bg-red-50 text-red-600 rounded-lg border border-red-200 hover:bg-red-100 transition font-medium text-sm"
                            >
                                <Trash2 className="w-4 h-4 mr-2" /> Delete Issue
                            </button>
                        )}
                        {isModerator && (
                            <button
                                onClick={handleNotifyAdmin}
                                className="flex items-center px-4 py-2 bg-orange-50 text-orange-600 rounded-lg border border-orange-200 hover:bg-orange-100 transition font-medium text-sm"
                            >
                                <AlertOctagon className="w-4 h-4 mr-2" /> Notify Admin
                            </button>
                        )}
                    </div>

                    <p className="text-lg text-gray-700 leading-relaxed mb-6 bg-gray-50 p-6 rounded-xl border border-gray-100">{issue.description}</p>

                    <div className="flex items-center text-sm text-gray-600 space-x-6">
                        <span className="flex items-center">
                            <User className="w-4 h-4 mr-2" />
                            By: {issue.reportedBy?.email || issue.reportedBy?.mobile || "Unknown Civilian"}
                        </span>
                        <span className="flex items-center">
                            <MapPin className="w-4 h-4 mr-2" />
                            {issue.address}, {issue.state} ({issue.zone})
                        </span>
                    </div>
                </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                    <MessageCircle className="w-6 h-6 mr-2 text-governmentDarkB" /> Action Log & Discussion
                </h3>

                <div className="space-y-6 mb-8">
                    {issue.comments && issue.comments.length > 0 ? (
                        issue.comments.map(comment => (
                            <div key={comment.id} className={`p-5 rounded-xl border flex items-start ${comment.role === 'SYSTEM' ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-100 shadow-sm'}`}>
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 shrink-0 
                                    ${comment.role === 'SYSTEM' ? 'bg-gray-400 text-white' : 'bg-governmentDarkB text-white'}`}>
                                    {comment.role === 'SYSTEM' ? '⚙️' : comment.user.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <div className="flex items-center mb-1">
                                        <span className={`font-bold mr-2 ${comment.role === 'SYSTEM' ? 'text-gray-600' : 'text-gray-900'}`}>{comment.user}</span>
                                        <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full border border-gray-200">{comment.role}</span>
                                    </div>
                                    <p className={`${comment.role === 'SYSTEM' ? 'text-gray-500 italic' : 'text-gray-700'}`}>{comment.text}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500 italic bg-gray-50 p-4 rounded-xl text-center">No official logs or comments. Add a note to start the log.</p>
                    )}
                </div>

                {user ? (
                    <form onSubmit={handleReplySubmit} className="mt-6 flex space-x-3">
                        <input
                            type="text"
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Add an official note or reply..."
                            className="flex-1 border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-governmentTeal bg-gray-50"
                        />
                        <button
                            type="submit"
                            className="px-6 py-3 bg-governmentDarkB text-white rounded-lg hover:bg-blue-900 transition flex items-center justify-center shadow font-medium"
                        >
                            <Send className="w-4 h-4 mr-2" /> Send
                        </button>
                    </form>
                ) : (
                    <div className="mt-6 text-center text-gray-500 bg-gray-50 p-4 rounded-xl border border-gray-200">
                        Please log in to participate.
                    </div>
                )}
            </div>
        </div>
    );
};

export default IssueDetailsPage;
