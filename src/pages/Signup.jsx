import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus } from 'lucide-react';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await register(name, email, password);
            navigate('/');
        } catch (err) {
            setError(err.message || 'Failed to sign up');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-ui-bg flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-fade-in-up">
                <div className="p-8 md:p-10">
                    <h2 className="text-3xl font-extrabold text-text-primary mb-2">Sign up</h2>
                    <p className="text-text-light mb-8">Join us to share and find food.</p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm font-medium text-center">
                                {error}
                            </div>
                        )}

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-text-light uppercase tracking-wider mb-2">Full Name</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-brand-400 focus:ring-1 focus:ring-brand-400 outline-none transition font-medium text-text-primary"
                                    placeholder="Aditya Bodke"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-text-light uppercase tracking-wider mb-2">Email Address</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-brand-400 focus:ring-1 focus:ring-brand-400 outline-none transition font-medium text-text-primary"
                                    placeholder="mail@example.com"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-text-light uppercase tracking-wider mb-2">Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    minLength={6}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-brand-400 focus:ring-1 focus:ring-brand-400 outline-none transition font-medium text-text-primary"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full bg-brand-400 text-white font-bold text-lg py-3 rounded-lg shadow-lg hover:bg-brand-500 hover:shadow-xl transition-all transform hover:-translate-y-0.5 ${loading ? 'opacity-70' : ''}`}
                        >
                            {loading ? 'CREATING ACCOUNT...' : 'CONTINUE'}
                        </button>

                        <div className="text-center pt-4">
                            <p className="text-text-secondary text-sm">
                                Already have an account?{' '}
                                <Link to="/login" className="text-brand-400 font-bold hover:underline">
                                    Login Here
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Signup;
