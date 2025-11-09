
import React from 'react';
import { Protocol } from '../types.ts';

interface ResultCardProps {
  loading: boolean;
  result: Protocol | 'not_found' | 'error' | null;
  userInput: { time: string; distance: string; category: string };
}

const InfoRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
    <dt className="text-sm font-medium text-slate-400">{label}</dt>
    <dd className="mt-1 text-sm text-slate-200 sm:mt-0 sm:col-span-2">{value}</dd>
  </div>
);

const YamlDisplay: React.FC<{ userInput: { time: string; distance: string; category: string } }> = ({ userInput }) => {
  const yamlString = `
new_protocol:
  description: "Generated from user input"
  time_duration_min: "${userInput.time || 'N/A'}"
  distance_m: "${userInput.distance || 'N/A'}"
  category: "${userInput.category || 'N/A'}"
`.trim();
 const handleDownload = () => {
    const blob = new Blob([yamlString], { type: 'application/x-yaml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'new_protocol.yml';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  return (
    <div className="mt-4">
      <h4 className="text-md font-semibold text-slate-200">Suggested YAML for New Protocol</h4>
      <pre className="mt-2 bg-slate-900/70 p-4 rounded-lg text-sm text-cyan-300 overflow-x-auto">
        <code>{yamlString}</code>
      </pre>
      <button
        onClick={handleDownload}
        className="mt-4 w-full flex items-center justify-center gap-2 bg-slate-700 text-slate-200 font-semibold py-2 px-4 rounded-lg hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-slate-500 transition-all duration-200"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 9.293a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" />
        </svg>
        Download .yml
      </button>
    </div>
  );
};


export const ResultCard: React.FC<ResultCardProps> = ({ loading, result, userInput }) => {
  if (loading) {
    return (
      <div className="w-full max-w-3xl mx-auto min-h-[200px] flex items-center justify-center">
         <svg className="animate-spin h-8 w-8 text-cyan-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
      </div>
    );
  }

  if (!result) return null;

  return (
    <div className="w-full max-w-3xl mx-auto bg-slate-800/50 p-6 rounded-xl border border-slate-700 shadow-lg animate-fade-in">
      {result === 'not_found' && (
        <div>
          <h3 className="text-lg font-bold text-yellow-400">No Matching Protocol Found</h3>
          <p className="mt-2 text-slate-400">The agent could not find an existing protocol that matches your description. You can create a new protocol using the details below.</p>
          <YamlDisplay userInput={userInput} />
        </div>
      )}
      {result === 'error' && (
         <div>
          <h3 className="text-lg font-bold text-red-500">An Error Occurred</h3>
          <p className="mt-2 text-slate-400">Sorry, something went wrong while communicating with the agent. Please try again.</p>
        </div>
      )}
      {typeof result === 'object' && result !== null && (
        <div>
           <h3 className="text-lg font-bold text-green-400">Protocol Match Found!</h3>
           <div className="mt-4 border-t border-slate-700">
             <dl className="divide-y divide-slate-700">
                <InfoRow label="Protocol ID" value={result.protocol_id} />
                <InfoRow label="Description" value={result.description} />
                <InfoRow label="Time Duration" value={result.time_duration_min} />
                <InfoRow label="Distance" value={result.distance_m} />
                <InfoRow label="Category" value={result.category} />
             </dl>
           </div>
        </div>
      )}
    </div>
  );
};

// Add fade-in animation to tailwind config (or in a style tag for this setup)
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fadeIn 0.5s ease-out forwards;
}
`;
document.head.appendChild(style);