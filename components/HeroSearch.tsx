import React, { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { HOT_KEYWORDS } from '../constants';

const HeroSearch: React.FC = () => {
  const [keyword, setKeyword] = useState('');

  return (
    <div className="w-full bg-gradient-to-b from-primary-50 to-white pt-6 pb-4">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Search Box Container */}
        <div className="bg-white p-2 rounded-lg shadow-md flex flex-col md:flex-row items-center border border-gray-200 ring-1 ring-primary-100">
          
          {/* Keyword Input */}
          <div className="flex-grow w-full md:w-auto relative border-b md:border-b-0 md:border-r border-gray-200 p-2">
            <input 
              type="text" 
              placeholder="關鍵字(例：工作職稱、公司名、技能" 
              className="w-full h-10 px-2 outline-none text-gray-700 placeholder-gray-400 text-lg focus:placeholder-primary-300"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>

          {/* Location Select */}
          <div className="w-full md:w-1/4 relative border-b md:border-b-0 md:border-r border-gray-200 p-2 group cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between px-2 h-10 text-gray-400 group-hover:text-primary-600">
              <span className="text-lg">地區</span>
              <ChevronDown size={20} />
            </div>
          </div>

          {/* Category Select */}
          <div className="w-full md:w-1/4 relative p-2 group cursor-pointer hover:bg-gray-50 transition-colors">
             <div className="flex items-center justify-between px-2 h-10 text-gray-400 group-hover:text-primary-600">
              <span className="text-lg">職務類別</span>
              <ChevronDown size={20} />
            </div>
          </div>

          {/* Search Button */}
          <div className="w-full md:w-auto p-1">
            <button className="w-full md:w-32 h-12 bg-primary-700 hover:bg-primary-800 text-white rounded font-bold text-lg flex items-center justify-center transition-colors shadow-sm ring-2 ring-transparent hover:ring-secondary-400">
              <Search className="mr-1 text-secondary-400" size={24} />
              搜尋
            </button>
          </div>
        </div>

        {/* Hot Keywords */}
        <div className="mt-4 flex flex-wrap items-center gap-y-2 text-sm text-gray-600">
          <span className="mr-2 text-primary-700 font-medium">熱門關鍵字：</span>
          {HOT_KEYWORDS.map((kw) => (
            <a key={kw} href="#" className="mr-4 hover:text-secondary-600 hover:underline transition-colors">
              {kw}
            </a>
          ))}
        </div>

      </div>
    </div>
  );
};

export default HeroSearch;