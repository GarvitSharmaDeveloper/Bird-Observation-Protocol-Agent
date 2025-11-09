
import React, { useState, FormEvent } from 'react';

interface ProtocolFormProps {
  onSearch: (time: string, distance: string, category: string) => void;
  loading: boolean;
}

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
    </svg>
);

const InputField: React.FC<{
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder: string;
  disabled: boolean;
}> = ({ label, value, onChange, placeholder, disabled }) => (
  <div className="w-full">
    <label className="block text-sm font-medium text-slate-300 mb-2">{label}</label>
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={2}
      className="w-full p-3 bg-slate-800 border border-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-shadow duration-200 resize-none text-slate-100 placeholder-slate-500"
      disabled={disabled}
    />
  </div>
);

export const ProtocolForm: React.FC<ProtocolFormProps> = ({ onSearch, loading }) => {
  const [time, setTime] = useState('');
  const [distance, setDistance] = useState('');
  const [category, setCategory] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!time && !distance && !category) return;
    onSearch(time, distance, category);
  };
  
  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto bg-slate-800/50 p-6 rounded-xl border border-slate-700 shadow-lg">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <InputField label="Time Duration" value={time} onChange={(e) => setTime(e.target.value)} placeholder="e.g., 0 to 9 minutes" disabled={loading} />
          <InputField label="Distance" value={distance} onChange={(e) => setDistance(e.target.value)} placeholder="e.g., 25, 50, >50m" disabled={loading} />
          <InputField label="Category" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g., Flyover" disabled={loading} />
        </div>
        <button
          type="submit"
          disabled={loading || (!time && !distance && !category)}
          className="w-full flex items-center justify-center gap-2 bg-cyan-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500 transition-all duration-200 disabled:bg-slate-700 disabled:cursor-not-allowed disabled:text-slate-400"
        >
          {loading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Searching...
            </>
          ) : (
            <>
              <SearchIcon />
              Find Protocol
            </>
          )}
        </button>
      </div>
    </form>
  );
};
