import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

const translations = {
    en: {
        appTitle: 'Bhandaara Finder',
        home: 'Home',
        addEvent: 'Add Bhandaara',
        viewEvents: 'Upcoming Bhandaaras',
        details: 'Details',
        date: 'Date',
        time: 'Time',
        location: 'Location',
        organizer: 'Organizer',
        food: 'Prasad / Food',
        contact: 'Contact',
        submit: 'Submit Bhandaara',
        searchCity: 'Search by City',
        noEvents: 'No upcoming bhandaaras found.',
        loading: 'Loading...',
        back: 'Back',
        nameParams: 'Bhandaara Name',
        address: 'Address',
        city: 'City',
        description: 'Description (Optional)',
        submitSuccess: 'Bhandaara added successfully!',
        getDirections: 'Get Directions'
    },
    mr: {
        appTitle: 'भंडारा शोधक',
        home: 'मुख्य पृष्ठ',
        addEvent: 'भंडारा जोडा',
        viewEvents: 'येणारे भंडारे',
        details: 'तपशील',
        date: 'तारीख',
        time: 'वेळ',
        location: 'ठिकाण',
        organizer: 'आयोजक',
        food: 'प्रसाद / जेवण',
        contact: 'संपर्क',
        submit: 'भंडारा जमा करा',
        searchCity: 'शहराने शोधा',
        noEvents: 'कोणतेही आगामी भंडारे सापडले नाहीत.',
        loading: 'लोड होत आहे...',
        back: 'मागे',
        nameParams: 'भंडारा नाव',
        address: 'पत्ता',
        city: 'शहर',
        description: 'वर्णन (पर्यायी)',
        submitSuccess: 'भंडारा यशस्वीरित्या जोडला!',
        getDirections: 'दिशा मिळवा'
    }
};

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('en');

    const t = (key) => {
        return translations[language][key] || key;
    };

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'mr' : 'en');
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t, toggleLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
