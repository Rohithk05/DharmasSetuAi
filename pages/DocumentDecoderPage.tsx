import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import LanguageSelector from '../components/LanguageSelector';
import { useLanguage } from '../context/LanguageContext';
import { languages } from '../data/languages';

const DocumentDecoderPage: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [originalSummary, setOriginalSummary] = useState<string>('');
    const [displayedSummary, setDisplayedSummary] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isTranslating, setIsTranslating] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const { language, setLanguage } = useLanguage();

    // Reset language to English when component mounts or a new file is chosen
    useEffect(() => {
        setLanguage('en');
    }, [file]);


    useEffect(() => {
        const translateSummary = async () => {
            if (language === 'en' || !originalSummary) {
                setDisplayedSummary(originalSummary);
                return;
            }

            setIsTranslating(true);
            try {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
                const targetLanguage = languages.find(l => l.code === language)?.name || 'English';
                const prompt = `Translate the following legal document summary into ${targetLanguage}. Keep the formatting and key legal terms intact as much as possible, but make the language natural for a native speaker of ${targetLanguage}:\n\n${originalSummary}`;
                
                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: prompt,
                });

                setDisplayedSummary(response.text);

            } catch (err) {
                console.error('Translation error:', err);
                setError('Could not translate the summary. Please try again.');
                setDisplayedSummary(originalSummary); // Fallback to original
            } finally {
                setIsTranslating(false);
            }
        };

        translateSummary();

    }, [language, originalSummary]);


    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setOriginalSummary('');
            setDisplayedSummary('');
            setError('');
        }
    };

    const handleAnalyze = async () => {
        if (!file) {
            setError('Please upload a document first.');
            return;
        }
        setIsLoading(true);
        setError('');
        setOriginalSummary('');
        setDisplayedSummary('');
        setLanguage('en'); // Reset to english on new analysis

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            
            if (file.type.startsWith('image/')) {
                 const base64String = await new Promise<string>((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve((reader.result as string).split(',')[1]);
                    reader.onerror = error => reject(error);
                    reader.readAsDataURL(file);
                });

                const imagePart = {
                    inlineData: {
                        mimeType: file.type,
                        data: base64String,
                    },
                };
                const textPart = {
                    text: "You are a helpful legal assistant. A user has uploaded an image of a legal document. Analyze the text in the image and provide a simplified, easy-to-understand summary. Explain the key sections, the purpose of the document, and what a person should pay close attention to. Format the output clearly with headings."
                };
    
                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: { parts: [imagePart, textPart] },
                });
    
                setOriginalSummary(response.text);
                setDisplayedSummary(response.text);

            } else {
                // In a real application, you would process the document (e.g., extract text).
                // For this demo, we'll send a mock prompt based on the file name.
                const prompt = `You are a helpful legal assistant. A user has uploaded a document named "${file.name}". Assuming this is a standard legal document of its type (e.g., lease agreement, non-disclosure agreement), provide a simplified, easy-to-understand summary of what such a document typically contains. Do not invent specific details. Explain the key sections, the purpose of the document, and what a person should pay close attention to. Format the output clearly with headings.`;
                
                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: prompt,
                });
    
                setOriginalSummary(response.text);
                setDisplayedSummary(response.text);
            }


        } catch (err) {
            console.error(err);
            setError('An error occurred while analyzing the document. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-brand-primary">Legal Document Decoder</h1>
                <p className="text-lg text-gray-600 mt-2">Upload a legal document to get a simple, plain-language summary.</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="flex flex-col items-center space-y-4">
                    <label htmlFor="file-upload" className="w-full max-w-lg cursor-pointer bg-brand-extralight border-2 border-dashed border-brand-secondary rounded-lg p-8 text-center hover:border-brand-primary transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        <span className="mt-2 block text-sm font-medium text-brand-primary">
                            {file ? `Selected: ${file.name}` : 'Click to upload a document'}
                        </span>
                        <span className="text-xs text-gray-500">(PDF, DOC, TXT, PNG)</span>
                    </label>
                    <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".pdf,.doc,.docx,.txt,.png" />
                    
                    <Button onClick={handleAnalyze} disabled={!file || isLoading} className="w-full max-w-lg">
                        {isLoading ? 'Analyzing...' : 'Analyze Document'}
                    </Button>
                </div>

                {error && <p className="text-center text-red-600 mt-4">{error}</p>}
            </div>

            {isLoading && <Spinner />}

            {displayedSummary && (
                <div className="bg-white p-8 rounded-lg shadow-lg">
                    <div className="flex justify-between items-center border-b pb-2 mb-4">
                        <h2 className="text-2xl font-bold text-brand-secondary">Analysis Result</h2>
                        <div className="flex items-center space-x-2">
                            {isTranslating && <span className="text-sm text-gray-500">Translating...</span>}
                            <LanguageSelector />
                        </div>
                    </div>
                    <div className="prose max-w-none text-gray-700 whitespace-pre-wrap">
                        {displayedSummary}
                    </div>
                </div>
            )}
        </div>
    );
};

export default DocumentDecoderPage;