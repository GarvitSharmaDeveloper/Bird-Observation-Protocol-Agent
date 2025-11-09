
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header.tsx';
import { ProtocolForm } from './components/ProtocolForm.tsx';
import { ResultCard } from './components/ResultCard.tsx';
import { findMatchingProtocol } from './services/geminiService.ts';
import { Protocol } from './types.ts';
import Navbar from './components/Navbar'

type SearchResult = Protocol | 'not_found' | 'error' | null;

const App: React.FC = () => {
  const [result, setResult] = useState<SearchResult>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [userInput, setUserInput] = useState({ time: '', distance: '', category: '' });

  const handleSearch = useCallback(async (time: string, distance: string, category: string) => {
    setLoading(true);
    setResult(null);
    setUserInput({ time, distance, category });

    try {
      const protocol = await findMatchingProtocol(time, distance, category);
      setResult(protocol);
    } catch (error) {
      console.error("Error finding matching protocol:", error);
      setResult('error');
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    
    <div className="bg-slate-900 min-h-screen text-white p-4 sm:p-6 lg:p-8">
      
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <Navbar />
        <Header />
        
        <main className="w-full mt-10">
          <ProtocolForm onSearch={handleSearch} loading={loading} />
          <div className="mt-8 w-full">
             <ResultCard result={result} loading={loading} userInput={userInput} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;