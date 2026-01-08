# Bhandaara Finder

A full-stack web application to find and list Bhandaara (community food service) events.

## Features

- **Find Bhandaaras**: View upcoming community food events in a card layout.
- **Add Bhandaara**: Submit new events with details like location, food, and contact info.
- **Detail View**: See full event details including google maps integration.
- **Bilingual Support**: Full support for English and Marathi languages.
- **Search**: Filter events by city or address.
- **Mobile Responsive**: Beautiful UI that works on all devices.

## Tech Stack

- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Data Storage**: LocalStorage (Mock Database for Demo) / Ready for Firebase

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Locally**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## Database Information

Currently, the application uses `localStorage` to simulate a database so you can test it immediately without configuration.

To switch to **Firebase**:
1. Create a project in [Firebase Console](https://console.firebase.google.com/).
2. Create a Firestore Database.
3. Add your Firebase config in `src/services/firebase.js` (you'll need to create this).
4. Update `src/services/bhandaraService.js` to use Firestore methods instead of LocalStorage.

## Project Structure

- `src/components`: Reusable UI components
- `src/pages`: Main application pages
- `src/context`: State management (Language)
- `src/services`: Data handling logic
