import React, { useState } from 'react';
import { X } from 'lucide-react';

const FloatingLogin: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed top-24 right-4 md:right-10 z-40 hidden md:flex flex-col items-end animate-fade-in-up">
      <div className="bg-white p-4 rounded-lg shadow-xl border-l-4 border-primary-500 w-72 relative">
        <button 
          onClick={() => setIsVisible(false)} 
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
        >
          <X size={16} />
        </button>
        
        <div className="flex items-start space-x-3">
          <div className="shrink-0 bg-primary-50 rounded-full p-2">
             {/* Simple SVG Mascot representation in Brand Colors */}
             <svg width="40" height="40" viewBox="0 0 100 100" className="text-primary-600 fill-current">
               <circle cx="50" cy="50" r="45" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" />
               <circle cx="35" cy="40" r="5" fill="#1e3a8a" />
               <circle cx="65" cy="40" r="5" fill="#1e3a8a" />
               <path d="M 35 60 Q 50 75 65 60" stroke="#1e3a8a" strokeWidth="3" fill="none" />
             </svg>
          </div>
          <div>
            <p className="text-primary-900 font-bold mb-1">找工作別再大海撈針啦~</p>
            <p className="text-gray-600 text-sm mb-3">登入就能看到專屬推薦！</p>
            <div className="flex space-x-2">
               <button onClick={() => setIsVisible(false)} className="text-gray-500 text-sm hover:underline hover:text-primary-600">下次再說</button>
               <button className="bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold px-4 py-1.5 rounded transition-colors shadow-sm">
                 立即登入
               </button>
            </div>
          </div>
        </div>
        
        {/* Triangle pointer */}
        <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white border-b border-l border-gray-200 transform rotate-45"></div>
      </div>
    </div>
  );
};

export default FloatingLogin;