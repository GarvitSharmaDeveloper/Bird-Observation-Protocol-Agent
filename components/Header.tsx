
import React from 'react';

export const Header: React.FC = () => (
  <header className="text-center w-full">
    <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 text-transparent bg-clip-text">
      Observation Protocol Agent
    </h1>
    <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
      Describe your observation protocol, and our Gemini-powered agent will find a match or help create a new one.
    </p>
  </header>
);
