
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-white p-8 md:p-12 rounded-lg shadow-lg">
      <h1 className="text-4xl font-bold text-brand-primary text-center mb-8">About DharmaSetu</h1>
      
      <div className="max-w-4xl mx-auto text-gray-700 space-y-6">
        <p className="text-lg">
          <strong>DharmaSetu</strong> is founded on a simple, yet powerful principle: to create a seamless and trustworthy bridge (a 'Setu') between individuals seeking legal guidance and the professionals who can provide it, all within the framework of law and righteousness ('Dharma').
        </p>

        <div className="grid md:grid-cols-2 gap-8 items-center py-6">
            <div>
                 <h2 className="text-2xl font-bold text-brand-secondary mb-3">Our Mission</h2>
                 <p>
                    Our core mission is to empower every citizen by making legal services accessible, transparent, and user-friendly. We strive to break down the barriers of complexity and intimidation often associated with the legal world, ensuring that quality legal assistance is just a few clicks away.
                 </p>
            </div>
            <img src="https://picsum.photos/seed/mission/500/300" alt="Our Mission" className="rounded-lg shadow-md"/>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center py-6">
            <img src="https://picsum.photos/seed/vision/500/300" alt="Our Vision" className="rounded-lg shadow-md order-last md:order-first"/>
            <div>
                <h2 className="text-2xl font-bold text-brand-secondary mb-3">Our Vision</h2>
                <p>
                    We envision a future where anyone, regardless of their background or location, can confidently navigate their legal challenges. DharmaSetu aims to be the most reliable digital platform for legal connectivity in the nation, fostering a community built on trust, expertise, and a shared commitment to justice.
                </p>
            </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-brand-secondary text-center mb-6">Our Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="p-4">
              <h3 className="text-xl font-semibold text-brand-primary mb-2">Integrity</h3>
              <p>We operate with the utmost honesty and transparency, ensuring all interactions on our platform are fair and ethical.</p>
            </div>
            <div className="p-4">
              <h3 className="text-xl font-semibold text-brand-primary mb-2">Accessibility</h3>
              <p>We are dedicated to making legal services available to everyone, simplifying the process of finding and connecting with legal experts.</p>
            </div>
            <div className="p-4">
              <h3 className="text-xl font-semibold text-brand-primary mb-2">Excellence</h3>
              <p>We are committed to maintaining a high standard of quality, featuring only verified and reputable legal professionals in our directory.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
