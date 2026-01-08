import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { Home, Plus, List, Globe, LogIn, LogOut, User, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { t, language, toggleLanguage } = useLanguage();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  // Mocking Shadcn Button Variants
  const baseBtnClass = "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-9 px-3";
  const defaultBtnClass = "bg-primary text-primary-foreground hover:bg-primary/90";
  const ghostBtnClass = "hover:bg-accent hover:text-accent-foreground text-foreground";
  const outlineBtnClass = "border border-input bg-background hover:bg-accent hover:text-accent-foreground text-foreground";

  const getBtnClass = (variant) => {
    switch (variant) {
      case 'default': return `${baseBtnClass} ${defaultBtnClass} `;
      case 'ghost': return `${baseBtnClass} ${ghostBtnClass} `;
      case 'outline': return `${baseBtnClass} ${outlineBtnClass} `;
      default: return `${baseBtnClass} ${defaultBtnClass} `;
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between mx-auto px-4 max-w-7xl">
        <Link to="/" className="flex items-center gap-2 group">
          {/* Keeping user requested logo but wrapped nicely if needed, mostly just clean */}
          <img src="/logo.png" alt="Bhandaara" className="h-10 w-10 object-contain" />
          <div className="flex flex-col">
            <h1 className="text-lg font-semibold text-foreground leading-tight group-hover:text-primary transition-colors">
              {t('appTitle')}
            </h1>
            <p className="text-xs text-muted-foreground hidden sm:block">
              Find Community Food
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1 sm:gap-2">
          <Link to="/">
            <button className={getBtnClass(isActive('/') ? 'default' : 'ghost')}>
              <Home className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">{t('home')}</span>
            </button>
          </Link>

          <Link to="/add">
            <button className={getBtnClass(isActive('/add') ? 'default' : 'ghost')}>
              <Plus className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">{t('addEvent')}</span>
            </button>
          </Link>

          <Link to="/">
            {/* View All links to Home in this mock but styled as separate button as per ref */}
            <button className={getBtnClass(false ? 'default' : 'ghost')}>
              <List className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">View All</span>
            </button>
          </Link>

          <button
            onClick={toggleLanguage}
            className={`${getBtnClass('outline')} ml - 2`}
          >
            <Globe className="h-4 w-4 mr-2" />
            <span className="font-medium">{language === 'en' ? 'मराठी' : 'English'}</span>
          </button>

          {user ? (
            <div className="flex items-center gap-2 ml-2 pl-2 border-l border-border">
              <span className="text-sm font-medium text-foreground px-2">{user.name.split(' ')[0]}</span>
              <button
                onClick={handleLogout}
                className={getBtnClass('ghost')}
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Link to="/login">
              <button className={`${getBtnClass('ghost')} ml - 1`}>
                <LogIn className="h-4 w-4 mr-2" /> Login
              </button>
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-t border-border p-4 space-y-2 shadow-lg absolute w-full left-0 animate-fade-in-up">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block">
            <button className={`w - full justify - start ${getBtnClass(isActive('/') ? 'default' : 'ghost')} `}>
              <Home className="h-4 w-4 mr-2" /> {t('home')}
            </button>
          </Link>
          <Link to="/add" onClick={() => setMobileMenuOpen(false)} className="block">
            <button className={`w - full justify - start ${getBtnClass(isActive('/add') ? 'default' : 'ghost')} `}>
              <Plus className="h-4 w-4 mr-2" /> {t('addEvent')}
            </button>
          </Link>
          <button
            onClick={() => {
              toggleLanguage();
              setMobileMenuOpen(false);
            }}
            className={`w - full justify - start ${getBtnClass('outline')} `}
          >
            <Globe className="h-4 w-4 mr-2" /> {language === 'en' ? 'Switch to Marathi' : 'Switch to English'}
          </button>

          <div className="pt-2 border-t border-border">
            {user ? (
              <button onClick={handleLogout} className={`w - full justify - start text - destructive ${getBtnClass('ghost')} `}>
                <LogOut className="h-4 w-4 mr-2" /> Logout
              </button>
            ) : (
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="block">
                <button className={`w - full justify - start ${getBtnClass('ghost')} `}>
                  <LogIn className="h-4 w-4 mr-2" /> Login
                </button>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
