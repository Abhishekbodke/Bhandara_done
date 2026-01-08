import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Calendar, MapPin, Utensils, Clock } from 'lucide-react';
import { format, isToday, isTomorrow } from 'date-fns';

const BhandaraCard = ({ bhandara }) => {
    const { t } = useLanguage();
    const date = new Date(bhandara.date);

    const getDateBadge = () => {
        if (isToday(date)) {
            return <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-accent text-accent-foreground hover:bg-accent/80">Today</span>;
        }
        if (isTomorrow(date)) {
            return <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">Tomorrow</span>;
        }
        return null;
    };

    return (
        <div className="card-devotional overflow-hidden hover:shadow-lg transition-all duration-300 group flex flex-col h-full">
            <div className="p-6 pb-3 flex-grow">
                <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {bhandara.name}
                    </h3>
                    {getDateBadge()}
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                    Organized by: {bhandara.organizer}
                </p>

                <div className="space-y-3 pb-4">
                    <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-primary flex-shrink-0" />
                        <span>{format(date, 'dd MMM yyyy')}</span>
                        <Clock className="h-4 w-4 text-primary ml-2 flex-shrink-0" />
                        <span>{bhandara.time}</span>
                    </div>

                    <div className="flex items-start gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="line-clamp-2 text-foreground">{bhandara.address}, {bhandara.city}</span>
                    </div>

                    <div className="flex items-start gap-2 text-sm">
                        <Utensils className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="line-clamp-2 text-foreground capitalize">{bhandara.foodDetails}</span>
                    </div>
                </div>
            </div>

            <div className="p-6 pt-0 mt-auto">
                <Link
                    to={`/event/${bhandara.id}`}
                    className="block w-full"
                >
                    <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 w-full btn-saffron">
                        View Details
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default BhandaraCard;
