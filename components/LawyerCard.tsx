
import React from 'react';
import { Link } from 'react-router-dom';
import { Lawyer } from '../types';
import { useAuth } from '../hooks/useAuth';

interface LawyerCardProps {
  lawyer: Lawyer;
}

const LawyerCard: React.FC<LawyerCardProps> = ({ lawyer }) => {
    const { isAuthenticated, toggleBookmark, isBookmarked } = useAuth();
    
    const handleBookmarkClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        toggleBookmark(lawyer.id);
    };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 group flex flex-col">
      <div className="relative">
        <div className="w-full h-56 bg-brand-light flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-brand-secondary" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
        </div>
        {isAuthenticated && (
            <button 
                onClick={handleBookmarkClick}
                className={`absolute top-2 right-2 p-2 rounded-full transition-colors duration-200 ${isBookmarked(lawyer.id) ? 'bg-brand-accent text-white' : 'bg-white/70 text-brand-primary hover:bg-white'}`}
                aria-label={isBookmarked(lawyer.id) ? 'Remove bookmark' : 'Add bookmark'}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={isBookmarked(lawyer.id) ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
            </button>
        )}
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-brand-primary mb-1">{lawyer.name}</h3>
        <p className="text-brand-secondary font-semibold mb-2">{lawyer.specialization}</p>
        <div className="flex items-center text-gray-600 text-sm mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            <span>{lawyer.city}, {lawyer.state}</span>
        </div>
        <p className="text-gray-700 text-sm mb-4 h-20 overflow-hidden">{lawyer.bio}</p>
        <div className="border-t border-gray-200 pt-4 text-sm space-y-2">
            <div className="flex items-center text-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2.003 5.884L10 2.5l7.997 3.384A1 1 0 0119 6.84V17a1 1 0 01-1 1H2a1 1 0 01-1-1V6.84a1 1 0 011.003-.956zM10 4.5a1 1 0 011 1v5.5a1 1 0 01-2 0V5.5a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                <a href={`mailto:${lawyer.email}`} className="hover:text-brand-accent">{lawyer.email}</a>
            </div>
            <div className="flex items-center text-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.518.759a11.037 11.037 0 006.158 6.158l.759-1.518a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <a href={`tel:${lawyer.phone}`} className="hover:text-brand-accent">{lawyer.phone}</a>
            </div>
        </div>
        <div className="mt-auto pt-4">
            <Link 
                to={`/directory/${lawyer.id}`} 
                className="block w-full text-center bg-brand-secondary text-white font-semibold py-2 px-4 rounded-md hover:bg-brand-primary transition-colors"
            >
                View Profile
            </Link>
        </div>
      </div>
    </div>
  );
};

export default LawyerCard;
