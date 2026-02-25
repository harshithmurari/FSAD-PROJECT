import React from 'react';
import { Link } from 'react-router-dom';
import { Users, FileText, Send } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="w-full">
            <section className="text-center py-20 px-4">
                <h1 className="text-5xl font-extrabold text-governmentDarkB mb-6 leading-tight">
                    Connecting Citizens with Leaders
                </h1>
                <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                    civicConnect is the modern platform bridging the gap between public issues and responsive leadership. Report issues, track progress, and communicate transparently.
                </p>
                <div className="flex justify-center flex-wrap gap-4">
                    <Link
                        to="/login"
                        className="px-8 py-3 bg-governmentTeal text-white text-lg font-semibold rounded-lg shadow-lg hover:bg-teal-700 transition transform hover:-translate-y-1"
                    >
                        Login
                    </Link>
                    <Link
                        to="/login"
                        className="px-8 py-3 bg-white text-governmentDarkB text-lg font-semibold rounded-lg shadow border border-gray-200 hover:bg-gray-50 transition transform hover:-translate-y-1"
                    >
                        View Public Issues
                    </Link>
                </div>
            </section>

            <section className="py-16">
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-2xl shadow-sm text-center border border-gray-100 hover:shadow-lg transition">
                        <div className="mx-auto bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                            <FileText className="w-8 h-8 text-governmentDarkB" />
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-gray-900">Report Issues</h3>
                        <p className="text-gray-600">Easily submit local problems like potholes or broken streetlights with location details.</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm text-center border border-gray-100 hover:shadow-lg transition">
                        <div className="mx-auto bg-green-50 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                            <Send className="w-8 h-8 text-governmentTeal" />
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-gray-900">Track Progress</h3>
                        <p className="text-gray-600">Monitor the status of your reported issues in real-time as local leaders take action.</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm text-center border border-gray-100 hover:shadow-lg transition">
                        <div className="mx-auto bg-purple-50 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                            <Users className="w-8 h-8 text-purple-600" />
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-gray-900">Transparent Communication</h3>
                        <p className="text-gray-600">Engage in direct dialogue with politicians and public servants regarding community matters.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
