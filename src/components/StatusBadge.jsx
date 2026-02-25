import React from 'react';

const StatusBadge = ({ status }) => {
    let colorClass = '';

    switch (status) {
        case 'Open':
            colorClass = 'bg-red-100 text-red-800 border-red-200';
            break;
        case 'In Progress':
            colorClass = 'bg-yellow-100 text-yellow-800 border-yellow-200';
            break;
        case 'Resolved':
            colorClass = 'bg-green-100 text-green-800 border-green-200';
            break;
        default:
            colorClass = 'bg-gray-100 text-gray-800 border-gray-200';
    }

    return (
        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border ${colorClass}`}>
            {status}
        </span>
    );
};

export default StatusBadge;
