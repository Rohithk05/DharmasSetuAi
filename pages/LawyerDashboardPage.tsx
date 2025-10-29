
import React, { useState, useEffect, FormEvent } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Link, useNavigate } from 'react-router-dom';
import { GoogleGenAI } from '@google/genai';
import Spinner from '../components/ui/Spinner';

// A reusable component for displaying statistics
const StatCard = ({ title, value, icon }: { title: string; value: string; icon: React.ReactNode }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center space-x-4">
        <div className="bg-brand-light text-brand-primary p-3 rounded-full">
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-500 font-medium">{title}</p>
            <p className="text-2xl font-bold text-brand-primary">{value}</p>
        </div>
    </div>
);

interface ChatMessage {
    sender: 'user' | 'bot';
    text: string;
}

const LawyerDashboardPage: React.FC = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    // State for statistics
    const [casesHandled, setCasesHandled] = useState(0);
    const [casesWon, setCasesWon] = useState(0);
    const [successRate, setSuccessRate] = useState('0.00%');

    // State for AI Assistant
    const [aiQuery, setAiQuery] = useState('');
    const [aiChatHistory, setAiChatHistory] = useState<ChatMessage[]>([]);
    const [isBotLoading, setIsBotLoading] = useState(false);
    const [aiError, setAiError] = useState('');

    useEffect(() => {
        if (user) {
            const storedStats = localStorage.getItem(`dharmaLawyerStats_${user.id}`);
            if (storedStats) {
                const { handled, won } = JSON.parse(storedStats);
                setCasesHandled(handled || 0);
                setCasesWon(won || 0);
            }
        }
    }, [user]);

    useEffect(() => {
        if (casesHandled > 0) {
            const rate = (casesWon / casesHandled) * 100;
            setSuccessRate(`${rate.toFixed(2)}%`);
        } else {
            setSuccessRate('N/A');
        }
    }, [casesHandled, casesWon]);


    const handleLogout = () => {
        logout();
        navigate('/');
    };
    
    const handleStatsUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        if(user) {
            localStorage.setItem(`dharmaLawyerStats_${user.id}`, JSON.stringify({ handled: casesHandled, won: casesWon }));
            alert("Statistics updated!");
        }
    };

    const handleAiQuerySubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!aiQuery.trim() || isBotLoading) return;

        const newHistory: ChatMessage[] = [...aiChatHistory, { sender: 'user', text: aiQuery }];
        setAiChatHistory(newHistory);
        setAiQuery('');
        setIsBotLoading(true);
        setAiError('');

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: aiQuery,
                config: {
                  systemInstruction: "You are a helpful legal AI assistant for Indian law. Your task is to provide clear and concise explanations of Indian legal sections when asked. Be accurate and to the point.",
                },
              });

            setAiChatHistory([...newHistory, { sender: 'bot', text: response.text }]);
        } catch (err) {
            console.error("AI Assistant Error:", err);
            setAiError('Sorry, something went wrong. Please try again.');
            setAiChatHistory(newHistory); // Revert history if API fails
        } finally {
            setIsBotLoading(false);
        }
    };

    // Mock data for appointments and messages
    const appointments = [
        { id: 1, client: 'Rohan Gupta', time: 'Tomorrow at 10:00 AM', topic: 'Patent Application' },
        { id: 2, client: 'Priya Patel', time: 'Tomorrow at 2:30 PM', topic: 'Divorce Finalization' },
        { id: 3, client: 'Vikram Singh', time: 'Friday at 11:00 AM', topic: 'Case Appeal Strategy' },
    ];

    const messages = [
        { id: 1, client: 'Sneha Reddy', preview: 'Just sent over the property documents for your review.', time: '1h ago', unread: true },
        { id: 2, client: 'Arjun Desai', preview: 'Can we reschedule our meeting to next week?', time: '5h ago', unread: false },
        { id: 3, client: 'Meera Iyer', preview: 'Thank you for the advice regarding the environmental compliance audit.', time: 'Yesterday', unread: false },
    ];


    return (
        <div className="space-y-8">
            {/* Header Section */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-3xl font-bold text-brand-primary">Lawyer Dashboard</h1>
                        <p className="text-gray-600 mt-1">Welcome back, {user?.name}!</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="bg-brand-accent text-white font-semibold py-2 px-4 rounded-md hover:bg-red-700 transition-colors flex-shrink-0"
                    >
                        Logout
                    </button>
                </div>
            </div>

            {/* Statistics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard title="Cases Handled" value={String(casesHandled)} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>} />
                <StatCard title="Success Rate" value={successRate} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} />
                <StatCard title="Client Rating" value="4.9/5.0" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>} />
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Left Column: Stats + Appointments */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Update Statistics */}
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-bold text-brand-secondary mb-4 border-b pb-2">Update Your Statistics</h2>
                        <form onSubmit={handleStatsUpdate} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                            <div>
                                <label htmlFor="casesHandled" className="block text-sm font-medium text-gray-700">Total Cases Handled</label>
                                <input type="number" id="casesHandled" value={casesHandled} onChange={e => setCasesHandled(Number(e.target.value))} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm bg-white text-gray-900" />
                            </div>
                            <div>
                                <label htmlFor="casesWon" className="block text-sm font-medium text-gray-700">Total Cases Won</label>
                                <input type="number" id="casesWon" value={casesWon} onChange={e => setCasesWon(Number(e.target.value))} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm bg-white text-gray-900" />
                            </div>
                            <button type="submit" className="w-full bg-brand-primary text-white font-semibold py-2 rounded-md hover:bg-brand-secondary transition-colors">Update Stats</button>
                        </form>
                    </div>

                     {/* Upcoming Appointments */}
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-bold text-brand-secondary mb-4 border-b pb-2">Upcoming Appointments</h2>
                        <div className="space-y-4">
                            {appointments.map(apt => (
                                <div key={apt.id} className="p-4 bg-brand-extralight rounded-md flex justify-between items-center">
                                    <div>
                                        <p className="font-semibold text-brand-primary">{apt.client}</p>
                                        <p className="text-sm text-gray-600">{apt.topic}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-medium text-brand-secondary">{apt.time}</p>
                                        <a href="#" className="text-sm text-brand-accent hover:underline">View Details</a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column: Messages + AI Assistant */}
                <div className="space-y-8">
                    {/* Client Messages */}
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-bold text-brand-secondary mb-4 border-b pb-2">Client Messages</h2>
                        <div className="space-y-3">
                            {messages.map(msg => (
                                <Link to={`/lawyer-dashboard/chat/${msg.id}`} key={msg.id} className="block p-3 hover:bg-gray-50 rounded-md cursor-pointer border-l-4 border-transparent">
                                    <div className="flex justify-between items-start">
                                        <p className={`font-semibold ${msg.unread ? 'text-brand-primary' : 'text-gray-600'}`}>{msg.client}</p>
                                        <p className="text-xs text-gray-400">{msg.time}</p>
                                    </div>
                                    <p className="text-sm text-gray-500 truncate">{msg.preview}</p>
                                </Link>
                            ))}
                            <Link to={`/lawyer-dashboard/chat/${messages[0].id}`} className="w-full text-center block bg-brand-secondary text-white font-semibold py-2 mt-2 rounded-md hover:bg-brand-primary transition-colors">
                                Open Chat
                            </Link>
                        </div>
                    </div>

                    {/* Legal AI Assistant */}
                    <div className="bg-white p-6 rounded-lg shadow-md flex flex-col h-[40rem]">
                        <h2 className="text-2xl font-bold text-brand-secondary mb-4 border-b pb-2">Legal AI Assistant</h2>
                        <div className="flex-grow bg-white border border-gray-200 rounded-md p-3 overflow-y-auto space-y-3 mb-4">
                            {aiChatHistory.length === 0 && <p className="text-sm text-center text-gray-500">Ask a question about a legal section to get started.</p>}
                            {aiChatHistory.map((chat, index) => (
                                <div key={index} className={`flex ${chat.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <p className={`max-w-xs md:max-w-sm lg:max-w-md break-words rounded-lg px-3 py-2 text-sm ${chat.sender === 'user' ? 'bg-brand-secondary text-white' : 'bg-gray-200 text-brand-primary'}`}>
                                        {chat.text}
                                    </p>
                                </div>
                            ))}
                             {isBotLoading && <div className="flex justify-start"><Spinner /></div>}
                             {aiError && <p className="text-sm text-red-500">{aiError}</p>}
                        </div>
                        <form onSubmit={handleAiQuerySubmit} className="flex space-x-2">
                            <input
                                type="text"
                                value={aiQuery}
                                onChange={e => setAiQuery(e.target.value)}
                                placeholder="e.g., Explain IPC Section 302"
                                className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm bg-white text-gray-900"
                            />
                            <button type="submit" disabled={isBotLoading} className="bg-brand-primary text-white p-2 rounded-md hover:bg-brand-secondary transition-colors disabled:opacity-50">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" /></svg>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LawyerDashboardPage;
