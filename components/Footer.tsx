
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Footer: React.FC = () => {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const dashboardPath = user?.role === 'lawyer' ? '/lawyer-dashboard' : '/dashboard';

  return (
    <footer className="bg-brand-primary text-brand-extralight">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">DharmaSetu</h3>
            <p className="text-brand-light text-sm">Your bridge to justice. Connecting you with trusted legal professionals across the nation.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQs</Link></li>
              <li><Link to="/directory" className="hover:text-white transition-colors">Lawyer Directory</Link></li>
              <li className="pt-2 border-t border-brand-secondary/30"></li>
              {isAuthenticated ? (
                <>
                  <li><Link to={dashboardPath} className="hover:text-white transition-colors font-semibold">My Dashboard</Link></li>
                  <li><button onClick={handleLogout} className="text-left w-full hover:text-white transition-colors font-semibold">Logout</button></li>
                </>
              ) : (
                <>
                  <li><Link to="/login" className="hover:text-white transition-colors font-semibold">Login</Link></li>
                  <li><Link to="/signup" className="hover:text-white transition-colors font-semibold">Signup</Link></li>
                </>
              )}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-brand-light hover:text-white transition-colors">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
              </a>
              <a href="#" className="text-brand-light hover:text-white transition-colors">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
              </a>
              <a href="#" className="text-brand-light hover:text-white transition-colors">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.1 12.016c0 .825-.672 1.496-1.496 1.496h-1.383v1.86c0 .825-.672 1.496-1.496 1.496s-1.496-.671-1.496-1.496v-1.86H8.85c-.825 0-1.496-.671-1.496-1.496v-1.12c0-1.102.894-1.996 1.996-1.996h4.31c1.102 0 1.996.894 1.996 1.996v1.12zM12 10.4c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2z" clipRule="evenodd" /></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-brand-secondary pt-4 text-center text-sm text-brand-light">
          <p>&copy; {new Date().getFullYear()} DharmaSetu. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
