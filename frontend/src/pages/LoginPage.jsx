import React, { useState } from 'react';
import Logo from '../components/Logo';
import Card from '../components/Card';

// --- Login Page ---

const LoginPage = ({ setPage, setUserRole }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [selectedRole, setSelectedRole] = useState('Campaign Manager');
    const [error, setError] = useState('');
    
    const roles = ['Campaign Manager', 'Candidate', 'Data Analyst', 'Field Organizer', 'Communications Director'];

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');
        if (email.includes('@') && password.length > 5) {
            setUserRole(selectedRole);
            console.log('Logging in with:', email, selectedRole);
            setPage('dashboard');
        } else {
            setError('Invalid credentials. Please try again.');
        }
    };

    return (
        <div className="min-h-screen bg-lightBg dark:bg-darkBg flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <Logo />
                </div>
                <Card className="p-8 shadow-2xl">
                    <h2 className="text-2xl font-bold text-center text-textDark dark:text-textLight mb-2">Platform Login</h2>
                    <p className="text-center text-textMuted mb-6">Enter your credentials to access your dashboard.</p>
                    {error && <p className="bg-red-100 text-red-700 p-3 rounded-md mb-4 text-sm">{error}</p>}
                    <form onSubmit={handleLogin}>
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-textMuted mb-1" htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="e.g., manager@campaign.com"
                                className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-700 border border-borderLight dark:border-borderDark rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryAccent"
                                required
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-textMuted mb-1" htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-700 border border-borderLight dark:border-borderDark rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryAccent"
                                required
                            />
                        </div>
                         <div className="mb-6">
                            <label className="block text-sm font-medium text-textMuted mb-1" htmlFor="role">Select Your Role</label>
                            <select
                                id="role"
                                value={selectedRole}
                                onChange={(e) => setSelectedRole(e.target.value)}
                                className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-700 border border-borderLight dark:border-borderDark rounded-lg focus:outline-none focus:ring-2 focus:ring-primaryAccent"
                            >
                                {roles.map(role => <option key={role} value={role}>{role}</option>)}
                            </select>
                        </div>
                        <button type="submit" className="w-full bg-primaryAccent text-black hover:text-gray-500 font-bold py-3 px-4 rounded-lg hover:opacity-90 transition-all text-lg shadow-lg">
                            Login
                        </button>
                    </form>
                    <p className="text-xs text-textMuted text-center mt-4">
                        Forgot password? <a href="#" className="text-primaryAccent hover:underline">Reset it here</a>.
                    </p>
                </Card>
                <p className="text-center text-sm text-textMuted mt-6">
                    Don't have an account? <a href="#" onClick={() => setPage('landing')} className="text-primaryAccent hover:underline">Contact Sales</a>.
                </p>
            </div>
        </div>
    );
};

export default LoginPage;