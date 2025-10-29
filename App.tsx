
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';

import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LawyerDirectoryPage from './pages/LawyerDirectoryPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import FaqPage from './pages/FaqPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import ProtectedRoute from './components/ProtectedRoute';
import NotFoundPage from './pages/NotFoundPage';
import DocumentDecoderPage from './pages/DocumentDecoderPage';
import SituationalAdvisorPage from './pages/SituationalAdvisorPage';
import LawyerProfilePage from './pages/LawyerProfilePage';
import LawyerDashboardPage from './pages/LawyerDashboardPage';
import ClientChatPage from './pages/ClientChatPage';

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <HashRouter>
          <div className="min-h-screen flex flex-col font-sans bg-brand-extralight text-brand-primary">
            <Header />
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/directory" element={<LawyerDirectoryPage />} />
                <Route path="/directory/:id" element={<LawyerProfilePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/faq" element={<FaqPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route 
                  path="/dashboard" 
                  element={
                    <ProtectedRoute>
                      <DashboardPage />
                    </ProtectedRoute>
                  } 
                />
                 <Route 
                  path="/lawyer-dashboard" 
                  element={
                    <ProtectedRoute>
                      <LawyerDashboardPage />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/lawyer-dashboard/chat/:clientId" 
                  element={
                    <ProtectedRoute>
                      <ClientChatPage />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/document-decoder" 
                  element={
                    <ProtectedRoute>
                      <DocumentDecoderPage />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/situational-advisor" 
                  element={
                    <ProtectedRoute>
                      <SituationalAdvisorPage />
                    </ProtectedRoute>
                  } 
                />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </HashRouter>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;