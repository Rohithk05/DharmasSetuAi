import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center bg-white p-12 rounded-lg shadow-lg">
        <h1 className="text-4xl md:text-5xl font-bold text-brand-primary mb-4">
          DharmaSetu: Your Bridge to Justice
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
          Connecting you with experienced and trusted legal professionals. Find the right lawyer for your needs, right here.
        </p>
        <Link 
          to="/directory" 
          className="inline-block bg-brand-accent text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-red-700 transition-transform transform hover:scale-105"
        >
          Find a Lawyer Now
        </Link>
      </section>

      {/* Mission Section */}
      <section className="bg-white p-12 rounded-lg shadow-lg">
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-brand-primary mb-4">Our Mission</h2>
              <p className="text-gray-700 mb-4">
                At DharmaSetu, our mission is to demystify the legal process and make access to justice simple and straightforward for everyone. We believe that finding the right legal counsel should not be a daunting task.
              </p>
              <p className="text-gray-700">
                Our platform provides a comprehensive, curated directory of legal experts across various specializations and locations. We are committed to building a bridge of trust and transparency between clients and legal professionals.
              </p>
            </div>
            <div className="flex justify-center items-center p-4">
                <svg width="250" height="150" viewBox="0 0 250 150" xmlns="http://www.w3.org/2000/svg" className="text-brand-primary">
                    <defs>
                        <linearGradient id="bridgeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" style={{stopColor: '#457B9D', stopOpacity: 1}} />
                            <stop offset="100%" style={{stopColor: '#1D3557', stopOpacity: 1}} />
                        </linearGradient>
                    </defs>
                    <path d="M 20 130 C 70 30, 180 30, 230 130" stroke="url(#bridgeGradient)" strokeWidth="12" fill="none" strokeLinecap="round"/>
                    <line x1="85" y1="73" x2="85" y2="130" stroke="#457B9D" strokeWidth="8" strokeLinecap="round"/>
                    <line x1="165" y1="73" x2="165" y2="130" stroke="#457B9D" strokeWidth="8" strokeLinecap="round"/>
                    <line x1="10" y1="130" x2="240" y2="130" stroke="#1D3557" strokeWidth="10" strokeLinecap="round"/>
                </svg>
            </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="text-center">
          <h2 className="text-3xl font-bold text-brand-primary mb-8">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="text-brand-accent mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">1. Search & Filter</h3>
                <p className="text-gray-600">Use our powerful search and filter tools to narrow down lawyers by their specialization and location.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="text-brand-accent mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">2. View Profiles</h3>
                <p className="text-gray-600">Review detailed profiles, including biography, experience, and contact information.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="text-brand-accent mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">3. Connect Directly</h3>
                <p className="text-gray-600">Contact the lawyer of your choice directly through the provided email or phone number.</p>
              </div>
          </div>
      </section>
    </div>
  );
};

export default HomePage;