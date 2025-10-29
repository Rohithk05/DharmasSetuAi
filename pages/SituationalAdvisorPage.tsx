
import React, { useState, useMemo, useEffect } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { lawyers } from '../data/lawyers';
import { Lawyer } from '../types';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import LawyerCard from '../components/LawyerCard';
import LanguageSelector from '../components/LanguageSelector';
import { useLanguage } from '../context/LanguageContext';
import { languages } from '../data/languages';

interface AIResponse {
    guidance: string;
    suggested_specialization: string;
}

const SituationalAdvisorPage: React.FC = () => {
    const [situation, setSituation] = useState<string>('');
    const [originalGuidance, setOriginalGuidance] = useState<string>('');
    const [displayedGuidance, setDisplayedGuidance] = useState<string>('');
    const [suggestedSpecialization, setSuggestedSpecialization] = useState<string>('');

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isTranslating, setIsTranslating] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const { language, setLanguage } = useLanguage();

    const suggestedLawyers = useMemo(() => {
        if (!suggestedSpecialization) return [];
        const specializationRegex = new RegExp(suggestedSpecialization, 'i');
        return lawyers.filter(lawyer => specializationRegex.test(lawyer.specialization));
    }, [suggestedSpecialization]);
    
    // Reset language to English when a new query is made
    useEffect(() => {
        setLanguage('en');
    }, [isLoading]);

    useEffect(() => {
        const translateGuidance = async () => {
            if (language === 'en' || !originalGuidance) {
                setDisplayedGuidance(originalGuidance);
                return;
            }

            setIsTranslating(true);
            try {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
                const targetLanguage = languages.find(l => l.code === language)?.name || 'English';
                const prompt = `Translate the following legal guidance into ${targetLanguage}. Ensure the disclaimer about not being legal advice is clear and prominent. The tone should be helpful and professional for a native speaker of ${targetLanguage}:\n\n${originalGuidance}`;
                
                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: prompt,
                });

                setDisplayedGuidance(response.text);

            } catch (err) {
                console.error('Translation error:', err);
                setError('Could not translate the guidance. Please try again.');
                setDisplayedGuidance(originalGuidance); // Fallback to original
            } finally {
                setIsTranslating(false);
            }
        };

        translateGuidance();
    }, [language, originalGuidance]);


    const handleGetAdvice = async () => {
        if (!situation.trim()) {
            setError('Please describe your situation first.');
            return;
        }
        setIsLoading(true);
        setError('');
        setOriginalGuidance('');
        setDisplayedGuidance('');
        setSuggestedSpecialization('');

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const specializations = [...new Set(lawyers.map(l => l.specialization))];

            const responseSchema = {
                type: Type.OBJECT,
                properties: {
                    guidance: {
                        type: Type.STRING,
                        description: 'Provide general, non-binding guidance based on the user\'s situation. Explain the potential legal areas involved and suggest next steps. IMPORTANT: Start with a clear disclaimer that this is not legal advice and they should consult a qualified lawyer.'
                    },
                    suggested_specialization: {
                        type: Type.STRING,
                        description: `Based on the situation, suggest the most relevant legal specialization from the following list: ${specializations.join(', ')}.`
                    }
                }
            };
            
            const prompt = `A user needs legal guidance. Their situation is: "${situation}". Analyze the situation and provide guidance and a suggested lawyer specialization.`;

            const result = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: {
                    responseMimeType: 'application/json',
                    responseSchema: responseSchema,
                }
            });

            const parsedResponse: AIResponse = JSON.parse(result.text);
            setOriginalGuidance(parsedResponse.guidance);
            setDisplayedGuidance(parsedResponse.guidance);
            setSuggestedSpecialization(parsedResponse.suggested_specialization);
            
        } catch (err) {
            console.error(err);
            setError('An error occurred while getting advice. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <div className="max-w-4xl mx-auto space-y-8">
             <div className="text-center">
                <h1 className="text-4xl font-bold text-brand-primary">Situational Legal Advisor</h1>
                <p className="text-lg text-gray-600 mt-2">Describe your legal issue to receive AI-powered guidance and lawyer recommendations.</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="space-y-4">
                    <label htmlFor="situation" className="block text-lg font-medium text-gray-700">
                        Describe your situation:
                    </label>
                     <textarea
                        id="situation"
                        name="situation"
                        rows={6}
                        className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-secondary focus:border-brand-secondary sm:text-sm bg-white text-gray-900"
                        placeholder="For example: 'I am in a dispute with my landlord over the return of my security deposit...'"
                        value={situation}
                        onChange={e => setSituation(e.target.value)}
                        />
                    <Button onClick={handleGetAdvice} disabled={isLoading}>
                        {isLoading ? 'Getting Advice...' : 'Get AI Advice'}
                    </Button>
                </div>
                 {error && <p className="text-center text-red-600 mt-4">{error}</p>}
            </div>

            {isLoading && <Spinner />}

            {displayedGuidance && (
                <div className="space-y-8">
                    <div className="bg-white p-8 rounded-lg shadow-lg">
                        <div className="flex justify-between items-center border-b pb-2 mb-4">
                            <h2 className="text-2xl font-bold text-brand-secondary">AI Guidance</h2>
                            <div className="flex items-center space-x-2">
                                {isTranslating && <span className="text-sm text-gray-500">Translating...</span>}
                                <LanguageSelector />
                            </div>
                        </div>
                        <div className="bg-brand-extralight p-4 rounded-md">
                            <p className="text-gray-700 whitespace-pre-wrap">{displayedGuidance}</p>
                        </div>
                    </div>
                    {suggestedLawyers.length > 0 && (
                        <div className="bg-white p-8 rounded-lg shadow-lg">
                            <h2 className="text-2xl font-bold text-brand-secondary border-b pb-2 mb-4">
                                Suggested Lawyers specializing in {suggestedSpecialization}
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {suggestedLawyers.map(lawyer => (
                                    <LawyerCard key={lawyer.id} lawyer={lawyer} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default SituationalAdvisorPage;