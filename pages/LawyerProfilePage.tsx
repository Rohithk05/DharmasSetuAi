

import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { lawyers } from '../data/lawyers';
import { useAuth } from '../hooks/useAuth';
import NotFoundPage from './NotFoundPage';

const LawyerProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated, toggleBookmark, isBookmarked } = useAuth();
  
  const lawyer = lawyers.find(l => l.id === Number(id));

  if (!lawyer) {
    return <NotFoundPage />;
  }

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleBookmark(lawyer.id);
  };

  return (
    <div className="bg-white p-8 md:p-12 rounded-lg shadow-lg max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-start md:space-x-8">
        {/* Profile Picture and Actions */}
        <div className="flex-shrink-0 w-full md:w-1/3 text-center">
            <div className="relative w-48 h-48 mx-auto bg-brand-light rounded-full flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-32 w-32 text-brand-secondary" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
                {isAuthenticated && (
                    <button 
                        onClick={handleBookmarkClick}
                        className={`absolute top-2 right-2 p-3 rounded-full shadow-md transition-colors duration-200 ${isBookmarked(lawyer.id) ? 'bg-brand-accent text-white' : 'bg-white text-brand-primary hover:bg-gray-100'}`}
                        aria-label={isBookmarked(lawyer.id) ? 'Remove bookmark' : 'Add bookmark'}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={isBookmarked(lawyer.id) ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                        </svg>
                    </button>
                )}
            </div>
            <a 
                href={`mailto:${lawyer.email}`} 
                className="inline-block w-full bg-brand-accent text-white font-bold py-3 px-6 rounded-lg text-lg hover:bg-red-700 transition-transform transform hover:scale-105 mb-4"
            >
                Contact Now
            </a>
            <Link 
                to="/directory" 
                className="text-brand-secondary hover:underline"
            >
                &larr; Back to Directory
            </Link>
        </div>

        {/* Lawyer Details */}
        <div className="w-full md:w-2/3 mt-8 md:mt-0">
          <h1 className="text-4xl font-bold text-brand-primary">{lawyer.name}</h1>
          <p className="text-xl text-brand-secondary font-semibold mt-1 mb-4">{lawyer.specialization}</p>
          
          <div className="flex items-center text-gray-600 text-md mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span>{lawyer.city}, {lawyer.state}</span>
          </div>
           <div className="text-gray-600 text-md mb-2">
            <strong>Experience:</strong> {lawyer.experience} years
          </div>
          <div className="text-gray-600 text-md mb-6">
            <strong>Avg. Fee:</strong> ₹{lawyer.avgFee.toLocaleString('en-IN')} / consultation
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h2 className="text-2xl font-bold text-brand-primary mb-3">About</h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{lawyer.bio}</p>
          </div>

          <div className="border-t border-gray-200 pt-6 mt-6">
            <h2 className="text-2xl font-bold text-brand-primary mb-4">Contact Information</h2>
            <div className="space-y-3">
                <div className="flex items-center text-gray-700">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-brand-secondary" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2.003 5.884L10 2.5l7.997 3.384A1 1 0 0119 6.84V17a1 1 0 01-1 1H2a1 1 0 01-1-1V6.84a1 1 0 011.003-.956zM10 4.5a1 1 0 011 1v5.5a1 1 0 01-2 0V5.5a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                    <a href={`mailto:${lawyer.email}`} className="hover:text-brand-accent">{lawyer.email}</a>
                </div>
                <div className="flex items-center text-gray-700">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-brand-secondary" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.518.759a11.037 11.037 0 006.158 6.158l.759-1.518a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    <a href={`tel:${lawyer.phone}`} className="hover:text-brand-accent">{lawyer.phone}</a>
                </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default LawyerProfilePage;