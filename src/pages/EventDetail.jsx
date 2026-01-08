import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { getBhandaraById } from '../services/bhandaraService';
import { Calendar, Clock, MapPin, User, Utensils, Phone, ArrowLeft, Navigation } from 'lucide-react';

const EventDetail = () => {
    const { id } = useParams();
    const { t } = useLanguage();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const data = await getBhandaraById(id);
                setEvent(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchEvent();
    }, [id]);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen bg-ui-bg">
                <div className="flex flex-col items-center gap-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-brand-400"></div>
                </div>
            </div>
        );
    }

    if (!event) {
        return (
            <div className="text-center py-20 bg-ui-bg min-h-screen">
                <p className="text-2xl font-bold text-text-primary mb-4">Event not found</p>
                <Link to="/" className="text-brand-400 font-bold hover:underline inline-block">Back to Home</Link>
            </div>
        );
    }

    const mapQuery = encodeURIComponent(`${event.address}, ${event.city}`);
    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

    return (
        <div className="bg-ui-bg min-h-screen py-8">
            <div className="container mx-auto px-4 max-w-4xl">
                <Link to="/" className="inline-flex items-center text-text-secondary hover:text-brand-400 mb-6 transition font-medium">
                    <ArrowLeft size={20} className="mr-2" />
                    {t('back')}
                </Link>

                <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden animate-fade-in-up">
                    {/* Header */}
                    <div className="bg-gray-50/50 p-8 md:p-10 border-b border-gray-100">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-text-primary mb-3 leading-tight">{event.name}</h1>
                        <div className="flex items-center text-text-secondary font-medium text-lg">
                            <span className="bg-brand-50 text-brand-500 px-3 py-1 rounded-md text-sm font-bold uppercase tracking-wide mr-2">Organizer</span>
                            {event.organizer}
                        </div>
                    </div>

                    <div className="p-8 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
                        {/* Left Column: Essential Info */}
                        <div className="space-y-8">
                            <div className="bg-white">
                                <h3 className="text-xs font-bold text-text-light uppercase tracking-wider mb-4 border-b pb-2">Schedule & Menu</h3>

                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="bg-gray-50 p-3 rounded-xl text-text-primary">
                                            <Calendar className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-text-primary">Date</p>
                                            <p className="text-lg text-text-secondary">
                                                {new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-gray-50 p-3 rounded-xl text-text-primary">
                                            <Clock className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-text-primary">Time</p>
                                            <p className="text-lg text-text-secondary">{event.time}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-gray-50 p-3 rounded-xl text-text-primary">
                                            <Utensils className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-text-primary">Food Included</p>
                                            <p className="text-lg text-text-secondary leading-relaxed">{event.foodDetails}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Location & Contact */}
                        <div className="space-y-8">
                            <div>
                                <h3 className="text-xs font-bold text-text-light uppercase tracking-wider mb-4 border-b pb-2">Venue & Contact</h3>

                                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                                    <div className="flex items-start gap-3 mb-4">
                                        <MapPin className="text-brand-400 mt-1 flex-shrink-0" />
                                        <div>
                                            <p className="text-lg font-bold text-text-primary">{event.address}</p>
                                            <p className="text-text-secondary">{event.city}</p>
                                        </div>
                                    </div>

                                    <div className="mb-6">
                                        <a
                                            href={mapUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full bg-white border border-gray-200 text-brand-400 hover:border-brand-400 font-bold py-3 px-4 rounded-xl flex items-center justify-center transition shadow-sm hover:shadow-md"
                                        >
                                            <Navigation size={18} className="mr-2" />
                                            {t('getDirections')}
                                        </a>
                                    </div>

                                    <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                                        <Phone className="text-text-light" size={20} />
                                        <a href={`tel:${event.contact}`} className="text-lg font-bold text-text-primary hover:text-brand-400 transition">
                                            {event.contact}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetail;
