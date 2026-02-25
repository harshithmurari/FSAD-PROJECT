import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Home, User, Users, Globe, Map, Shield, AlertCircle } from 'lucide-react';

const Sidebar = () => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    if (!user) return null;

    const getLinks = () => {
        switch (user.role) {
            case 'MAIN_ADMIN':
                return [
                    { name: 'Global Dashboard', path: '/main-admin', icon: Globe },
                ];
            case 'ZONAL_ADMIN':
                return [
                    { name: 'Zone Dashboard', path: '/zonal-admin', icon: Map },
                ];
            case 'POLITICIAN':
                return [
                    { name: 'Constituency Rep', path: '/politician', icon: AlertCircle },
                ];
            case 'CIVILIAN':
                return [
                    { name: 'Civilian Dashboard', path: '/civilian', icon: Home },
                ];
            case 'MODERATOR':
                return [
                    { name: 'Moderator Dashboard', path: '/moderator', icon: Shield },
                ];
            case 'USER':
            default:
                return [
                    { name: 'Dashboard', path: '/user', icon: Home },
                ];
        }
    };

    const navLinks = getLinks();

    return (
        <div className="w-64 bg-governmentDarkB text-white h-screen flex flex-col fixed left-0 top-0 pt-16 shadow-lg hidden md:flex">
            <div className="flex-1 overflow-y-auto px-4 py-6">
                <ul className="space-y-2">
                    {navLinks.map((link) => {
                        const Icon = link.icon;
                        const isActive = location.pathname === link.path;
                        return (
                            <li key={link.name}>
                                <button
                                    onClick={() => navigate(link.path)}
                                    className={`w-full flex items-center p-3 rounded-lg transition-colors hover:bg-governmentTeal hover:text-white ${isActive ? 'bg-governmentTeal text-white' : 'text-gray-300'
                                        }`}
                                >
                                    <Icon className="w-5 h-5 mr-3" />
                                    {link.name}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>
            <div className="p-4 border-t border-gray-700">
                <div className="flex items-center mb-4 px-2">
                    <User className="w-8 h-8 rounded-full bg-gray-600 p-1 mr-3 text-white shrink-0" />
                    <div className="overflow-hidden pr-2">
                        <p className="text-sm font-semibold truncate leading-tight">{user.name}</p>
                        <p className="text-xs text-gray-400 mt-1 line-clamp-2">{
                            user.role === 'MAIN_ADMIN' ? 'Super Admin (India)' :
                                user.role === 'ZONAL_ADMIN' ? `${user.zone} Zone Admin` :
                                    user.role === 'POLITICIAN' ? `${user.state} MLA (${user.constituency})` :
                                        `${user.state} Citizen (${user.constituency})`
                        }</p>
                    </div>
                </div>
                <button
                    onClick={() => {
                        logout();
                        navigate('/');
                    }}
                    className="w-full flex items-center justify-center p-2 rounded-lg bg-red-600 hover:bg-red-700 transition-colors text-white"
                >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
