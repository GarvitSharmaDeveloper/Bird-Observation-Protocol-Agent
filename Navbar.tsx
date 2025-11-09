import React from 'react';
import { ChatIcon } from './Icons';

export const Navbar: React.FC = () => (
  <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-10">
    <nav className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <div className="flex items-center space-x-4">
          <a href="#" className="flex items-center space-x-2">
            <span className="text-white bg-teal-600 font-bold text-lg w-8 h-8 flex items-center justify-center rounded-md">BV</span>
            <div>
                <span className="font-bold text-lg text-gray-800">BioVoice</span>
                <p className="text-xs text-gray-500">Nature has a voice</p>
            </div>
          </a>
        </div>
        <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-teal-600">Docs</a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-teal-600">Protocols</a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-teal-600">About</a>
        </div>
        <div className="flex items-center">
            <button className="flex items-center gap-2 text-sm font-medium border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-100 transition-colors">
                <ChatIcon />
                <span>Chat</span>
            </button>
        </div>
      </div>
    </nav>
  </header>
);