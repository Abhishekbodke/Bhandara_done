const STORAGE_KEY = 'bhandara_events';

// Mock data to initialize if empty
const INITIAL_DATA = [
    {
        id: '1',
        name: 'Shri Ganesh Temple Annadan',
        organizer: 'Ganesh Mitra Mandal',
        date: '2026-01-15',
        time: '12:00 PM',
        address: '123 Temple Road, Near Market',
        city: 'Pune',
        foodDetails: 'Puri, Bhaji, Sweet Rice',
        contact: '9876543210',
        createdAt: new Date().toISOString()
    },
    {
        id: '2',
        name: 'Sai Baba Community Lunch',
        organizer: 'Sai Seva Trust',
        date: '2026-01-20',
        time: '1:00 PM',
        address: 'Sai Mandir, Main Square',
        city: 'Mumbai',
        foodDetails: 'Dal Khichdi, Sheera',
        contact: '9123456780',
        createdAt: new Date().toISOString()
    }
];

export const getBhandaras = async () => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
        return INITIAL_DATA;
    }
    return JSON.parse(data);
};

export const getBhandaraById = async (id) => {
    const events = await getBhandaras();
    return events.find(e => e.id === id);
};

export const addBhandara = async (bhandara) => {
    const events = await getBhandaras();
    const newEvent = {
        ...bhandara,
        id: Date.now().toString(),
        createdAt: new Date().toISOString()
    };
    const updatedEvents = [...events, newEvent];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEvents));
    return newEvent;
};

// Optional: Delete for Admin
export const deleteBhandara = async (id) => {
    const events = await getBhandaras();
    const updatedEvents = events.filter(e => e.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEvents));
};
