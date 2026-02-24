
import React from 'react';
import { DynamicPage } from '../types';
import { ArrowLeft } from 'lucide-react';

interface DynamicPageContentProps {
  page: DynamicPage;
  onBack: () => void;
}

const DynamicPageContent: React.FC<DynamicPageContentProps> = ({ page, onBack }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 animate-fade-in">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-primary-700 font-bold mb-8 hover:text-primary-900 transition-colors group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 返回首頁
      </button>
      
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-primary-900 text-white p-8 md:p-12">
          <h1 className="text-3xl md:text-5xl font-black mb-4">{page.title}</h1>
          <div className="w-16 h-1.5 bg-secondary-400 rounded-full"></div>
        </div>
        
        <div className="p-8 md:p-12 prose prose-lg max-w-none">
          <div 
            className="rich-text-content"
            dangerouslySetInnerHTML={{ __html: page.content }}
          />
        </div>
      </div>
    </div>
  );
};

export default DynamicPageContent;
