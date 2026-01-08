import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AddEvent from './pages/AddEvent';
import EventDetail from './pages/EventDetail';
import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-orange-50/30 flex flex-col font-sans">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/add" element={<AddEvent />} />
                <Route path="/event/:id" element={<EventDetail />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
              </Routes>
            </main>
            <footer className="bg-saffron-800 text-saffron-100 py-6 text-center">
              <p>© {new Date().getFullYear()} Bhandaara Finder. Sewa Paramo Dharma.</p>
            </footer>
          </div>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
