import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingOverlayProps {
  message: string;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ message }) => {
  return (
    <div className="fixed inset-0 bg-white/90 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 rounded-3xl shadow-2xl flex flex-col items-center text-center max-w-sm w-full border-4 border-secondary">
        <div className="relative">
           <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-25"></div>
           <Loader2 className="w-16 h-16 text-primary animate-spin relative z-10" />
        </div>
        <h2 className="mt-6 text-2xl font-bold text-dark animate-pulse">{message}</h2>
        <p className="mt-2 text-gray-500">The AI is crafting your adventure...</p>
      </div>
    </div>
  );
};