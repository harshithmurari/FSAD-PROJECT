import React from 'react';
import { useNavigate } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import { MessageSquare, Calendar, MapPin } from 'lucide-react';

const IssueCard = ({ issue }) => {
    const navigate = useNavigate();

    return (
        <div
            onClick={() => navigate(`/issue/${issue.id}`)}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md hover:border-governmentTeal transition-all cursor-pointer flex flex-col justify-between"
        >
            <div>
                <div className="flex justify-between items-start mb-3">
                    <div className="w-2/3">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-governmentTeal bg-teal-50 px-2 py-0.5 rounded-full mb-2 inline-block">
                            {issue.category}
                        </span>
                        <h3 className="text-lg font-bold text-gray-900 truncate leading-tight">{issue.title}</h3>
                    </div>
                    <StatusBadge status={issue.status} />
                </div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{issue.description}</p>
            </div>

            <div className="border-t border-gray-100 pt-3 mt-auto">
                <div className="flex items-center text-xs text-gray-500 mb-2 truncate">
                    <MapPin className="w-3 h-3 mr-1 shrink-0 text-gray-400" />
                    <span className="truncate">{issue.address}, {issue.state}</span>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-400">
                    <div className="flex items-center space-x-3">
                        <span className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            {issue.date || issue.createdAt?.split('T')[0]}
                        </span>
                        <span className="flex items-center">
                            <MessageSquare className="w-3 h-3 mr-1" />
                            {issue.comments?.length || 0}
                        </span>
                    </div>
                    <span className="truncate ml-2 max-w-[100px]">By {issue.reportedBy?.name || issue.reportedBy?.email?.split('@')[0] || issue.reportedBy?.mobile || 'Civilian'}</span>
                </div>
            </div>
        </div>
    );
};

export default IssueCard;
