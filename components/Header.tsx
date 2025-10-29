import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Header: React.FC = () => {
  const { isAuthenticated, logout, user } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? 'bg-brand-secondary text-white'
        : 'text-brand-primary hover:bg-brand-light hover:text-brand-primary'
    }`;
  
  const mobileNavLinkClass = ({ isActive }: { isActive:boolean }) => 
    `block px-3 py-2 rounded-md text-base font-medium ${
      isActive 
      ? 'bg-brand-secondary text-white' 
      : 'text-brand-primary hover:bg-brand-light hover:text-brand-primary'
    }`;
    
  const dashboardPath = user?.role === 'lawyer' ? '/lawyer-dashboard' : '/dashboard';

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center space-x-2">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-primary" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L1 9l4 2.5V18h3v-6h8v6h3v-6.5L23 9z" />
                <path d="M6 18v-5h12v5H6z"/>
               </svg>
              <span className="text-2xl font-bold text-brand-primary">DharmaSetu</span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink to="/" className={navLinkClass}>Home</NavLink>
              <NavLink to="/directory" className={navLinkClass}>Lawyer Directory</NavLink>
              <NavLink to="/about" className={navLinkClass}>About Us</NavLink>
              <NavLink to="/contact" className={navLinkClass}>Contact Us</NavLink>
              <NavLink to="/faq" className={navLinkClass}>FAQs</NavLink>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6">
              {isAuthenticated ? (
                <>
                  <span className="text-gray-600 mr-4">Welcome, {user?.name.split(' ')[0]}!</span>
                  <Link to={dashboardPath} className="bg-brand-secondary text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-brand-primary transition-colors">Dashboard</Link>
                  <button onClick={logout} className="ml-4 bg-brand-accent text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-red-700 transition-colors">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-brand-primary hover:bg-brand-light px-3 py-2 rounded-md text-sm font-medium transition-colors">Login</Link>
                  <Link to="/signup" className="ml-4 bg-brand-primary text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-brand-secondary transition-colors">Signup</Link>
                </>
              )}
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              type="button"
              className="bg-brand-primary inline-flex items-center justify-center p-2 rounded-md text-brand-light hover:text-white hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {!isMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink to="/" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>Home</NavLink>
            <NavLink to="/directory" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>Lawyer Directory</NavLink>
            <NavLink to="/about" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>About Us</NavLink>
            <NavLink to="/contact" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>Contact Us</NavLink>
            <NavLink to="/faq" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>FAQs</NavLink>
          </div>
          <div className="pt-4 pb-3 border-t border-gray-200">
            {isAuthenticated ? (
                <div className="px-5">
                    <p className="text-base font-medium text-brand-primary">{user?.name}</p>
                    <p className="text-sm font-medium text-gray-500">{user?.email}</p>
                    <div className="mt-3 space-y-1">
                        <NavLink to={dashboardPath} className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>Dashboard</NavLink>
                        <button onClick={() => { logout(); setIsMenuOpen(false); }} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-brand-primary hover:bg-brand-light">Logout</button>
                    </div>
                </div>
              ) : (
                <div className="px-2 space-y-1">
                  <NavLink to="/login" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>Login</NavLink>
                  <NavLink to="/signup" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>Signup</NavLink>
                </div>
              )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
