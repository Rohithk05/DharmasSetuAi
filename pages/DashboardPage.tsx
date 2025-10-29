
import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { lawyers } from '../data/lawyers';
import LawyerCard from '../components/LawyerCard';
import { Link, useNavigate } from 'react-router-dom';

const FeatureCard = ({ to, icon, title, description }: { to: string, icon: React.ReactNode, title: string, description: string }) => (
    <Link to={to} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-start">
        <div className="bg-brand-light text-brand-primary p-3 rounded-full mb-4">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-brand-primary mb-2">{title}</h3>
        <p className="text-gray-600 text-sm flex-grow">{description}</p>
        <span className="text-sm font-semibold text-brand-secondary mt-4 self-end">Go to {title} &rarr;</span>
    </Link>
);


const DashboardPage: React.FC = () => {
  const { user, bookmarks, logout } = useAuth();
  const navigate = useNavigate();
  
  const bookmarkedLawyers = lawyers.filter(lawyer => bookmarks.includes(lawyer.id));

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const features = [
    { 
        to: "/document-decoder", 
        icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
        title: "Document Decoder", 
        description: "Upload a legal document to get a simple, easy-to-understand summary of its key points." 
    },
    { 
        to: "/situational-advisor", 
        icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>, 
        title: "Situational Advisor", 
        description: "Describe your legal situation to receive AI-powered guidance and find relevant lawyers." 
    },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-start">
            <div>
                <h1 className="text-3xl font-bold text-brand-primary">Welcome, {user?.name}!</h1>
                <p className="text-gray-600 mt-1">This is your personal dashboard. Access your tools and resources below.</p>
            </div>
            <button 
                onClick={handleLogout} 
                className="bg-brand-accent text-white font-semibold py-2 px-4 rounded-md hover:bg-red-700 transition-colors flex-shrink-0"
            >
                Logout
            </button>
        </div>
      </div>
      
      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {features.map(feature => <FeatureCard key={feature.title} {...feature} />)}
      </div>

      {/* Bookmarks Section */}
      <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-brand-secondary mb-4 border-b pb-2">Your Bookmarked Lawyers</h2>
          {bookmarkedLawyers.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {bookmarkedLawyers.map(lawyer => (
                      <LawyerCard key={lawyer.id} lawyer={lawyer} />
                  ))}
              </div>
          ) : (
              <div className="text-center py-10">
                  <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No Bookmarks</h3>
                  <p className="mt-1 text-sm text-gray-500">You haven't bookmarked any lawyers yet. You can add them from the <Link to="/directory" className="text-brand-secondary hover:underline">Lawyer Directory</Link>.</p>
              </div>
          )}
      </div>
    </div>
  );
};

export default DashboardPage;
