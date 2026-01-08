import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { getBhandaras } from '../services/bhandaraService';
import BhandaraCard from '../components/BhandaraCard';
import { Search, MapPin, Plus, ChevronDown } from 'lucide-react';

const Home = () => {
    const { t } = useLanguage();
    const [events, setEvents] = useState([]);
    const [filteredEvents, setFilteredEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [cityFilter, setCityFilter] = useState('');

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const data = await getBhandaras();
                const today = new Date();
                today.setHours(0, 0, 0, 0);

                const upcoming = data.filter(e => new Date(e.date) >= today);
                upcoming.sort((a, b) => new Date(a.date) - new Date(b.date));

                setEvents(upcoming);
                setFilteredEvents(upcoming);
            } catch (error) {
                console.error('Failed to load events', error);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    useEffect(() => {
        if (cityFilter.trim() === '') {
            setFilteredEvents(events);
        } else {
            setFilteredEvents(events.filter(e =>
                e.city.toLowerCase().includes(cityFilter.toLowerCase()) ||
                e.address.toLowerCase().includes(cityFilter.toLowerCase())
            ));
        }
    }, [cityFilter, events]);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen bg-ui-bg">
                <div className="flex flex-col items-center gap-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-brand-400"></div>
                    <p className="text-brand-400 font-bold animate-pulse">Looking for food...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="gradient-hero py-16 sm:py-24 mb-12">
                <div className="container mx-auto px-4 text-center">
                    <div className="animate-float mb-6">
                        <span className="text-7xl sm:text-8xl">🙏</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                        <span className="text-gradient-saffron">Discover Community Bhandaaras</span>
                    </h1>
                    <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                        Find free prasad and community meals organized with love and devotion
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => document.getElementById('search-input').focus()}
                            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-11 px-8 py-2 btn-saffron gap-2 w-full sm:w-auto"
                        >
                            <Search className="h-5 w-5" /> Find Nearby
                        </button>
                        <Link to="/add">
                            <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-11 px-8 py-2 border border-primary text-primary hover:bg-primary hover:text-primary-foreground gap-2 w-full sm:w-auto bg-transparent">
                                <Plus className="h-5 w-5" /> Add New
                            </button>
                        </Link>
                    </div>
                </div>
            </section>

            <div className="container mx-auto px-4 max-w-6xl pb-16">
                <div className="flex items-center justify-center mb-8">
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center">
                        Upcoming Bhandaaras
                    </h2>
                </div>

                {/* Filter Bar */}
                <div className="sticky top-20 z-40 bg-background/95 backdrop-blur-md p-4 rounded-xl shadow-sm border border-border flex flex-col md:flex-row gap-4 mb-10 items-center justify-between transition-all supports-[backdrop-filter]:bg-background/60">
                    <div className="relative w-full md:flex-grow group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <input
                            id="search-input"
                            type="text"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pl-10 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 input-devotional"
                            placeholder="Search by city..."
                            value={cityFilter}
                            onChange={(e) => setCityFilter(e.target.value)}
                        />
                    </div>

                    <div className="relative w-full md:w-auto min-w-[200px]">
                        <input
                            type="date"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pl-10 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 input-devotional"
                            onChange={(e) => {
                                const date = new Date(e.target.value);
                                if (!isNaN(date)) {
                                    setFilteredEvents(events.filter(ev => new Date(ev.date).toDateString() === date.toDateString()));
                                } else {
                                    setFilteredEvents(events);
                                }
                            }}
                        />
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-lg">📅</span>
                        </div>
                    </div>
                </div>

                <div className="container mx-auto px-4 pb-16 max-w-6xl">
                    {filteredEvents.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 bg-card rounded-3xl shadow-sm border border-border text-center">
                            <div className="bg-muted p-6 rounded-full mb-6 relative">
                                <MapPin className="h-12 w-12 text-muted-foreground" />
                            </div>
                            <h3 className="text-2xl font-bold text-foreground mb-2">No Bhandaaras Found</h3>
                            <p className="text-muted-foreground mb-8 max-w-xs">{t('noEvents')}</p>
                            <Link to="/add" className="px-8 py-3 bg-saffron text-primary-foreground rounded-lg font-bold shadow-btn-saffron hover:opacity-90 hover:-translate-y-1 transition-all">
                                {t('addEvent')}
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredEvents.map(event => (
                                <BhandaraCard key={event.id} bhandara={event} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Home;
