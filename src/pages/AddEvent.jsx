import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { addBhandara } from '../services/bhandaraService';
import { Calendar, Clock, MapPin, User, Utensils, Phone, FileText } from 'lucide-react';

const AddEvent = () => {
    const { t } = useLanguage();
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        organizer: '',
        date: '',
        time: '',
        address: '',
        city: '',
        foodDetails: '',
        contact: '',
        description: ''
    });

    useEffect(() => {
        if (!user) {
            navigate('/login', { state: { from: location } });
        }
    }, [user, navigate, location]);

    if (!user) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            await addBhandara(formData);
            navigate('/');
        } catch (error) {
            console.error(error);
            alert('Error submitting form');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-ui-bg py-12 px-4">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="mb-8 pl-2 border-l-4 border-brand-400">
                    <h1 className="text-3xl font-extrabold text-text-primary capitalize">{t('submit')}</h1>
                    <p className="text-text-light mt-1 text-lg">Help others find your bhandaara.</p>
                </div>

                <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl overflow-hidden animate-fade-in-up border border-gray-100">
                    <div className="p-8 md:p-10 space-y-8">

                        {/* Section 1: Basic Info */}
                        <div className="space-y-6">
                            <h3 className="text-xl font-bold text-text-primary border-b pb-2">Event Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="col-span-1 md:col-span-2">
                                    <label className="block text-xs font-bold text-text-light uppercase tracking-wider mb-2">
                                        {t('nameParams')}
                                    </label>
                                    <input
                                        required
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-brand-400 focus:ring-1 focus:ring-brand-400 outline-none transition bg-gray-50 focus:bg-white font-medium text-text-primary"
                                        placeholder="e.g. Grand Mahaprasad"
                                    />
                                </div>

                                <div className="col-span-1 md:col-span-2">
                                    <label className="block text-xs font-bold text-text-light uppercase tracking-wider mb-2">
                                        {t('organizer')}
                                    </label>
                                    <input
                                        required
                                        type="text"
                                        name="organizer"
                                        value={formData.organizer}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-brand-400 focus:ring-1 focus:ring-brand-400 outline-none transition bg-gray-50 focus:bg-white font-medium text-text-primary"
                                        placeholder="Organization or Individual Name"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-text-light uppercase tracking-wider mb-2">
                                        {t('date')}
                                    </label>
                                    <input
                                        required
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                        min={new Date().toISOString().split('T')[0]}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-brand-400 focus:ring-1 focus:ring-brand-400 outline-none transition bg-gray-50 focus:bg-white font-medium text-text-primary"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-text-light uppercase tracking-wider mb-2">
                                        {t('time')}
                                    </label>
                                    <input
                                        required
                                        type="time"
                                        name="time"
                                        value={formData.time}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-brand-400 focus:ring-1 focus:ring-brand-400 outline-none transition bg-gray-50 focus:bg-white font-medium text-text-primary"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Section 2: Location & Food */}
                        <div className="space-y-6">
                            <h3 className="text-xl font-bold text-text-primary border-b pb-2">Venue & Food</h3>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-text-light uppercase tracking-wider mb-2">
                                        {t('address')}
                                    </label>
                                    <textarea
                                        required
                                        name="address"
                                        rows="2"
                                        value={formData.address}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-brand-400 focus:ring-1 focus:ring-brand-400 outline-none transition bg-gray-50 focus:bg-white font-medium text-text-primary"
                                        placeholder="Street, Landmark, Area"
                                    ></textarea>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-bold text-text-light uppercase tracking-wider mb-2">
                                            {t('city')}
                                        </label>
                                        <input
                                            required
                                            type="text"
                                            name="city"
                                            value={formData.city}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-brand-400 focus:ring-1 focus:ring-brand-400 outline-none transition bg-gray-50 focus:bg-white font-medium text-text-primary"
                                            placeholder="e.g. Mumbai"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-text-light uppercase tracking-wider mb-2">
                                            {t('contact')}
                                        </label>
                                        <input
                                            required
                                            type="tel"
                                            name="contact"
                                            value={formData.contact}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-brand-400 focus:ring-1 focus:ring-brand-400 outline-none transition bg-gray-50 focus:bg-white font-medium text-text-primary"
                                            placeholder="+91 99999 99999"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-text-light uppercase tracking-wider mb-2">
                                        {t('food')}
                                    </label>
                                    <input
                                        required
                                        type="text"
                                        name="foodDetails"
                                        value={formData.foodDetails}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-brand-400 focus:ring-1 focus:ring-brand-400 outline-none transition bg-gray-50 focus:bg-white font-medium text-text-primary"
                                        placeholder="What's on the menu?"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-6">
                            <button
                                type="submit"
                                disabled={submitting}
                                className={`w-full bg-brand-400 text-white font-extrabold text-lg py-4 rounded-xl shadow-xl shadow-brand-200 hover:bg-brand-500 hover:shadow-2xl transition-all transform hover:-translate-y-1 ${submitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                {submitting ? 'Creating Event...' : 'POST BHANDAARA'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddEvent;
