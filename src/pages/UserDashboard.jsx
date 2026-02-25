import React, { useState, useEffect } from 'react';
import IssueCard from '../components/IssueCard';
import Modal from '../components/Modal';
import { getIssues, addIssue } from '../data/issues';
import { PlusCircle, Image as ImageIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ZONES = {
    'North': ['Delhi', 'Punjab', 'Haryana', 'Uttar Pradesh', 'Uttarakhand', 'Himachal Pradesh', 'Jammu & Kashmir'],
    'South': ['Andhra Pradesh', 'Telangana', 'Karnataka', 'Kerala', 'Tamil Nadu'],
    'East': ['West Bengal', 'Odisha', 'Bihar', 'Jharkhand', 'Assam', 'Sikkim', 'Meghalaya', 'Tripura', 'Arunachal Pradesh', 'Manipur', 'Mizoram', 'Nagaland'],
    'West': ['Maharashtra', 'Gujarat', 'Goa', 'Madhya Pradesh', 'Chhattisgarh', 'Rajasthan']
};

const CATEGORIES = ['Roads', 'Water Supply', 'Electricity', 'Sanitation', 'Public Safety', 'Other'];

const UserDashboard = () => {
    const { user } = useAuth();
    const [issues, setIssues] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Form fields
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [address, setAddress] = useState('');
    const [zone, setZone] = useState('');
    const [stateName, setStateName] = useState('');
    const [category, setCategory] = useState('');

    const [errors, setErrors] = useState({});

    useEffect(() => {
        // Only load issues created by THIS specific civilian
        const loadedIssues = getIssues();
        const myIssues = loadedIssues.filter(i =>
            i.reportedBy?.email === user.email || i.reportedBy?.mobile === user.mobile
        );
        setIssues(myIssues);
    }, [user]);

    const validate = () => {
        let isValid = true;
        const newErrs = {};

        if (!title.trim()) { newErrs.title = 'Title is required'; isValid = false; }
        if (!description.trim()) { newErrs.description = 'Description is required'; isValid = false; }
        if (!address.trim()) { newErrs.address = 'Address is required'; isValid = false; }
        if (!zone) { newErrs.zone = 'Zone is required'; isValid = false; }
        if (!stateName) { newErrs.stateName = 'State is required'; isValid = false; }
        if (!category) { newErrs.category = 'Category is required'; isValid = false; }

        setErrors(newErrs);
        return isValid;
    };

    const submitIssue = (e) => {
        e.preventDefault();
        if (!validate()) return;

        const newIssue = {
            id: Date.now(),
            title: title.trim(),
            description: description.trim(),
            address: address.trim(),
            zone: zone,
            state: stateName,
            category: category,
            reportedBy: {
                email: user.email || "",
                mobile: user.mobile || ""
            },
            role: "CIVILIAN",
            status: "Pending",
            date: new Date().toISOString().split('T')[0],
            createdAt: new Date().toISOString(),
            comments: []
        };

        addIssue(newIssue);
        setIssues([newIssue, ...issues]);

        // Reset
        setTitle('');
        setDescription('');
        setAddress('');
        setZone('');
        setStateName('');
        setCategory('');
        setIsModalOpen(false);
    };

    const pendingCount = issues.filter(i => i.status === 'Pending').length;
    const resolvedCount = issues.filter(i => i.status === 'Resolved').length;

    return (
        <div>
            <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-gray-800">Civilian Dashboard</h2>
                    <p className="text-gray-500 mt-1">Track your submitted community issues.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center px-5 py-2.5 bg-governmentTeal text-white font-medium rounded-lg shadow hover:bg-teal-700 transition"
                >
                    <PlusCircle className="w-5 h-5 mr-2" />
                    Report Issue
                </button>
            </div>

            <div className="flex gap-4 mb-6">
                <div className="bg-white px-6 py-4 rounded-xl border border-gray-100 shadow-sm flex-1">
                    <p className="text-gray-500 text-sm font-semibold uppercase">Pending Reports</p>
                    <p className="text-2xl font-bold text-gray-800">{pendingCount}</p>
                </div>
                <div className="bg-white px-6 py-4 rounded-xl border border-gray-100 shadow-sm flex-1">
                    <p className="text-gray-500 text-sm font-semibold uppercase">Resolved Reports</p>
                    <p className="text-2xl font-bold text-green-600">{resolvedCount}</p>
                </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {issues.map((issue) => (
                    <IssueCard key={issue.id} issue={issue} />
                ))}
                {issues.length === 0 && (
                    <div className="text-gray-500 italic mt-8 col-span-full">You haven't reported any issues yet. Click "Report Issue" to submit your first report!</div>
                )}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Report a New Issue">
                <form onSubmit={submitIssue} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Issue Title <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => { setTitle(e.target.value); if (errors.title) setErrors({ ...errors, title: '' }); }}
                            className={`w-full border ${errors.title ? 'border-red-500' : 'border-gray-300'} rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-governmentTeal`}
                            placeholder="e.g. Broken streetlight"
                        />
                        {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description <span className="text-red-500">*</span></label>
                        <textarea
                            rows="3"
                            value={description}
                            onChange={(e) => { setDescription(e.target.value); if (errors.description) setErrors({ ...errors, description: '' }); }}
                            className={`w-full border ${errors.description ? 'border-red-500' : 'border-gray-300'} rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-governmentTeal`}
                            placeholder="Describe the issue in detail..."
                        />
                        {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Address Location <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            value={address}
                            onChange={(e) => { setAddress(e.target.value); if (errors.address) setErrors({ ...errors, address: '' }); }}
                            className={`w-full border ${errors.address ? 'border-red-500' : 'border-gray-300'} rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-governmentTeal`}
                            placeholder="e.g. 15 Main Street, Near Park"
                        />
                        {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address}</p>}
                    </div>

                    <div className="flex gap-4">
                        <div className="w-1/2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Zone <span className="text-red-500">*</span></label>
                            <select
                                value={zone}
                                onChange={(e) => {
                                    setZone(e.target.value);
                                    setStateName('');
                                    if (errors.zone) setErrors({ ...errors, zone: '' });
                                }}
                                className={`w-full border ${errors.zone ? 'border-red-500' : 'border-gray-300'} rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-governmentTeal bg-white`}
                            >
                                <option value="">Select Zone</option>
                                {Object.keys(ZONES).map(z => <option key={z} value={z}>{z}</option>)}
                            </select>
                            {errors.zone && <p className="text-xs text-red-500 mt-1">{errors.zone}</p>}
                        </div>
                        <div className="w-1/2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">State <span className="text-red-500">*</span></label>
                            <select
                                value={stateName}
                                onChange={(e) => { setStateName(e.target.value); if (errors.stateName) setErrors({ ...errors, stateName: '' }); }}
                                disabled={!zone}
                                className={`w-full border ${errors.stateName ? 'border-red-500' : 'border-gray-300'} rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-governmentTeal bg-white disabled:bg-gray-100`}
                            >
                                <option value="">Select State</option>
                                {zone && ZONES[zone].map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                            {errors.stateName && <p className="text-xs text-red-500 mt-1">{errors.stateName}</p>}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category <span className="text-red-500">*</span></label>
                        <select
                            value={category}
                            onChange={(e) => { setCategory(e.target.value); if (errors.category) setErrors({ ...errors, category: '' }); }}
                            className={`w-full border ${errors.category ? 'border-red-500' : 'border-gray-300'} rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-governmentTeal bg-white`}
                        >
                            <option value="">Select Category</option>
                            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                        {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Optional Images</label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center text-gray-400 bg-gray-50 cursor-pointer hover:bg-gray-100 transition">
                            <ImageIcon className="w-8 h-8 mb-2" />
                            <span className="text-sm">Click to mock upload images</span>
                        </div>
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
                            className="px-5 py-2 bg-governmentDarkB text-white font-medium rounded-lg hover:bg-blue-900 transition shadow"
                        >
                            Submit Report
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default UserDashboard;
