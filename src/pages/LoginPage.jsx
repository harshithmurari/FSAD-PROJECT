import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { determineUserRole } from '../utils/authLogic';
import { getCivilians, addCivilian } from '../data/civilians';

const ZONES = {
    'North': ['Delhi', 'Punjab', 'Haryana', 'Uttar Pradesh', 'Uttarakhand', 'Himachal Pradesh', 'Jammu & Kashmir'],
    'South': ['Andhra Pradesh', 'Telangana', 'Karnataka', 'Kerala', 'Tamil Nadu'],
    'East': ['West Bengal', 'Odisha', 'Bihar', 'Jharkhand', 'Assam', 'Sikkim', 'Meghalaya', 'Tripura', 'Arunachal Pradesh', 'Manipur', 'Mizoram', 'Nagaland'],
    'West': ['Maharashtra', 'Gujarat', 'Goa', 'Madhya Pradesh', 'Chhattisgarh', 'Rajasthan']
};

const LoginPage = () => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [loginMethod, setLoginMethod] = useState('email'); // 'email' | 'mobile'

    // Form fields
    const [email, setEmail] = useState('');
    const [mobile, setMobile] = useState('');
    const [password, setPassword] = useState('');
    const [zone, setZone] = useState('');
    const [stateName, setStateName] = useState('');

    const [errors, setErrors] = useState({
        email: '', mobile: '', password: '', zone: '', stateName: '', general: ''
    });

    const { login } = useAuth();
    const navigate = useNavigate();

    const validate = () => {
        let isValid = true;
        const newErrors = { email: '', mobile: '', password: '', zone: '', stateName: '', general: '' };

        if (isSignUp) {
            // Email Validation
            if (!email) {
                newErrors.email = 'Email is required.';
                isValid = false;
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                newErrors.email = 'Please enter a valid email format.';
                isValid = false;
            } else if (!email.endsWith('@gmail.com')) {
                newErrors.email = 'Only @gmail.com accounts are allowed.';
                isValid = false;
            }

            // Mobile Validation
            if (!mobile) {
                newErrors.mobile = 'Mobile number is required.';
                isValid = false;
            } else if (!/^\d{10}$/.test(mobile)) {
                newErrors.mobile = 'Mobile number must be exactly 10 digits.';
                isValid = false;
            }

            // Dropdown Validations
            if (!zone) {
                newErrors.zone = 'Zone is required.';
                isValid = false;
            }
            if (!stateName) {
                newErrors.stateName = 'State is required.';
                isValid = false;
            }

            // Password Validation
            if (!password) {
                newErrors.password = 'Password is required.';
                isValid = false;
            } else if (password.length < 6) {
                newErrors.password = 'Password must be at least 6 characters.';
                isValid = false;
            }

        } else {
            // LOGIN VALIDATION
            if (loginMethod === 'email') {
                if (!email) {
                    newErrors.email = 'Email is required.';
                    isValid = false;
                } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                    newErrors.email = 'Please enter a valid email format.';
                    isValid = false;
                } else if (!email.endsWith('@gmail.com')) {
                    newErrors.email = 'Only @gmail.com accounts are allowed.';
                    isValid = false;
                }
            } else {
                if (!mobile) {
                    newErrors.mobile = 'Mobile number is required.';
                    isValid = false;
                } else if (!/^\d{10}$/.test(mobile)) {
                    newErrors.mobile = 'Mobile number must be exactly 10 digits.';
                    isValid = false;
                }
            }

            if (!password) {
                newErrors.password = 'Password is required.';
                isValid = false;
            }
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleLogin = (e) => {
        e.preventDefault();

        // Reset errors
        setErrors({ email: '', mobile: '', password: '', zone: '', stateName: '', general: '' });

        if (!validate()) return;

        if (isSignUp) {
            // SIGNUP BLOCKS ADMIN/POLITICIANS Automatically
            const currentCivilians = getCivilians();

            if (currentCivilians.some(c => c.email.toLowerCase() === email.toLowerCase())) {
                setErrors(prev => ({ ...prev, email: 'Email already registered.' }));
                return;
            }
            if (currentCivilians.some(c => c.mobile === mobile)) {
                setErrors(prev => ({ ...prev, mobile: 'Mobile number already registered.' }));
                return;
            }

            const newCivilian = {
                email: email.toLowerCase(),
                password: password,
                mobile: mobile,
                zone: zone,
                state: stateName,
                role: 'CIVILIAN',
                name: email.split('@')[0],
                constituency: 'Not Assigned'
            };

            addCivilian(newCivilian);
            login(newCivilian);
            navigate('/civilian');

        } else {
            // LOGIN LOGIC
            let roleData = null;

            // STEP 1: Admin / Politician Login via predetermined logical emails
            if (loginMethod === 'email') {
                roleData = determineUserRole(email.toLowerCase());
            }

            // We matched an Admin/Politician scheme directly via logic
            if (roleData) {
                if (password !== roleData.expectedPassword) {
                    setErrors(prev => ({ ...prev, general: 'Incorrect password.' }));
                    return;
                }

                const finalAdminOrPolitician = {
                    email: email.toLowerCase(),
                    role: roleData.role,
                    name: roleData.name,
                    state: roleData.state,
                    zone: roleData.zone,
                    constituency: roleData.constituency
                };

                login(finalAdminOrPolitician);

                if (finalAdminOrPolitician.role === 'MAIN_ADMIN') navigate('/main-admin');
                else if (finalAdminOrPolitician.role === 'ZONAL_ADMIN') navigate('/zonal-admin');
                else if (finalAdminOrPolitician.role === 'POLITICIAN') navigate('/politician');
                else if (finalAdminOrPolitician.role === 'MODERATOR') navigate('/moderator');
                return;
            }

            // STEP 2: Not an admin/politician, check Civilian DB
            const currentCivilians = getCivilians();
            const civilianMatch = loginMethod === 'email'
                ? currentCivilians.find(c => c.email.toLowerCase() === email.toLowerCase())
                : currentCivilians.find(c => c.mobile === mobile);

            if (!civilianMatch) {
                setErrors(prev => ({ ...prev, general: 'Invalid credentials. Account not found.' }));
                return;
            }

            if (civilianMatch.password !== password) {
                setErrors(prev => ({ ...prev, general: 'Invalid credentials.' }));
                return;
            }

            // Succesful civilian login
            login(civilianMatch);
            navigate('/civilian');
        }
    };

    const clearFieldErrors = (field) => {
        if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
        if (errors.general) setErrors(prev => ({ ...prev, general: '' }));
    };

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-8rem)] py-10 px-4">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md border border-gray-100">
                <div className="text-center mb-6">
                    <h2 className="text-3xl font-extrabold text-governmentDarkB">
                        {isSignUp ? "Civilian Registration" : "CivicConnect Login"}
                    </h2>
                    <p className="text-gray-500 mt-2 text-sm">
                        {isSignUp ? "Create a citizen profile to report issues" : "Authentication Portal"}
                    </p>
                </div>

                {errors.general && (
                    <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm font-medium rounded-r shadow-sm">
                        {errors.general}
                    </div>
                )}

                {!isSignUp && (
                    <div className="flex bg-gray-100 p-1 rounded-lg mb-6">
                        <button
                            type="button"
                            onClick={() => { setLoginMethod('email'); clearFieldErrors('general'); }}
                            className={`flex-1 py-2 text-sm font-semibold rounded-md transition ${loginMethod === 'email' ? 'bg-white shadow text-governmentDarkB' : 'text-gray-500'}`}
                        >
                            Login with Email
                        </button>
                        <button
                            type="button"
                            onClick={() => { setLoginMethod('mobile'); clearFieldErrors('general'); }}
                            className={`flex-1 py-2 text-sm font-semibold rounded-md transition ${loginMethod === 'mobile' ? 'bg-white shadow text-governmentDarkB' : 'text-gray-500'}`}
                        >
                            Login with Mobile
                        </button>
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-5">

                    {(loginMethod === 'email' || isSignUp) && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email ID <span className="text-red-500">*</span></label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    clearFieldErrors('email');
                                }}
                                className={`w-full border ${errors.email ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-300'} rounded-lg p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-governmentTeal transition shadow-sm`}
                            />
                            {errors.email && <p className="mt-1 text-xs text-red-600 font-medium">{errors.email}</p>}
                        </div>
                    )}

                    {(loginMethod === 'mobile' || isSignUp) && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                maxLength="10"
                                value={mobile}
                                onChange={(e) => {
                                    // only allow digits
                                    if (/^\d*$/.test(e.target.value)) {
                                        setMobile(e.target.value);
                                        clearFieldErrors('mobile');
                                    }
                                }}
                                className={`w-full border ${errors.mobile ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-300'} rounded-lg p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-governmentTeal transition shadow-sm`}
                            />
                            {errors.mobile && <p className="mt-1 text-xs text-red-600 font-medium">{errors.mobile}</p>}
                        </div>
                    )}

                    {isSignUp && (
                        <div className="flex gap-3">
                            <div className="w-1/2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Zone <span className="text-red-500">*</span></label>
                                <select
                                    value={zone}
                                    onChange={(e) => {
                                        setZone(e.target.value);
                                        setStateName(''); // Reset state when zone changes
                                        clearFieldErrors('zone');
                                    }}
                                    className={`w-full border ${errors.zone ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-300'} rounded-lg p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-governmentTeal transition shadow-sm bg-white`}
                                >
                                    <option value="">Select Zone</option>
                                    {Object.keys(ZONES).map(z => <option key={z} value={z}>{z}</option>)}
                                </select>
                                {errors.zone && <p className="mt-1 text-xs text-red-600 font-medium">{errors.zone}</p>}
                            </div>
                            <div className="w-1/2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">State <span className="text-red-500">*</span></label>
                                <select
                                    value={stateName}
                                    onChange={(e) => {
                                        setStateName(e.target.value);
                                        clearFieldErrors('stateName');
                                    }}
                                    disabled={!zone}
                                    className={`w-full border ${errors.stateName ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-300'} rounded-lg p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-governmentTeal transition shadow-sm bg-white disabled:bg-gray-100`}
                                >
                                    <option value="">Select State</option>
                                    {zone && ZONES[zone].map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                                {errors.stateName && <p className="mt-1 text-xs text-red-600 font-medium">{errors.stateName}</p>}
                            </div>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password <span className="text-red-500">*</span></label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                clearFieldErrors('password');
                            }}
                            className={`w-full border ${errors.password ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-300'} rounded-lg p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-governmentTeal transition shadow-sm`}
                        />
                        {errors.password && <p className="mt-1 text-xs text-red-600 font-medium">{errors.password}</p>}
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-governmentDarkB text-white font-semibold py-3.5 rounded-lg hover:bg-blue-900 transition-colors shadow-md mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={
                            (loginMethod === 'email' && !isSignUp && (!email || !password)) ||
                            (loginMethod === 'mobile' && !isSignUp && (!mobile || !password)) ||
                            (isSignUp && (!email || !password || !mobile || !zone || !stateName))
                        }
                    >
                        {isSignUp ? "Create Civilian Account" : "Secure Login"}
                    </button>

                    <div className="text-center mt-4 border-t pt-4">
                        <button
                            type="button"
                            onClick={() => {
                                setIsSignUp(!isSignUp);
                                setErrors({ email: '', mobile: '', password: '', zone: '', stateName: '', general: '' });
                                setPassword('');
                                setEmail('');
                                setMobile('');
                                setLoginMethod('email');
                                setZone('');
                                setStateName('');
                            }}
                            className="text-governmentTeal hover:text-teal-800 hover:underline font-medium text-sm transition-colors"
                        >
                            {isSignUp ? "Already a civilian? Return to Login" : "Civilian? Create an account here"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
