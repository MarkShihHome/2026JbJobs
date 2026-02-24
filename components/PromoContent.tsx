
import React, { useState } from 'react';
import { CONTENT_TABS, QUICK_LINKS } from '../constants';
import { ChevronRight } from 'lucide-react';

const PromoContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState(CONTENT_TABS[0].id);
  const currentTab = CONTENT_TABS.find(t => t.id === activeTab) || CONTENT_TABS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Main Content (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Tabbed Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Tabs Header */}
            <div className="flex border-b border-gray-100 overflow-x-auto no-scrollbar">
              {CONTENT_TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-4 font-bold text-lg whitespace-nowrap transition-colors relative ${
                    activeTab === tab.id 
                      ? 'text-primary-800 bg-white' 
                      : 'text-gray-500 hover:text-primary-600 bg-primary-50/50'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <div className="absolute top-0 left-0 w-full h-1 bg-secondary-400"></div>
                  )}
                </button>
              ))}
            </div>

            {/* Content Area */}
            <div className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Left Image */}
                <div className="md:w-5/12">
                   <div className="relative rounded-lg overflow-hidden group cursor-pointer aspect-[16/10] shadow-sm">
                      <img 
                        src={currentTab.content.imageUrl} 
                        alt="Featured" 
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute bottom-0 left-0 w-full p-2 bg-gradient-to-t from-primary-900/80 to-transparent">
                        <span className="text-secondary-400 text-sm font-bold px-2">焦點頭條</span>
                      </div>
                   </div>
                </div>

                {/* Right List */}
                <div className="md:w-7/12 flex flex-col justify-between">
                  <ul className="space-y-4">
                    {currentTab.content.articles.map((article, idx) => (
                      <li key={idx} className="group cursor-pointer flex items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary-400 mt-2 mr-2 group-hover:bg-secondary-500 shrink-0"></span>
                        <span className="text-gray-700 font-medium text-lg leading-snug group-hover:text-primary-700 transition-colors line-clamp-2">
                          {article}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex justify-end">
                    <button className="text-sm text-gray-500 hover:text-primary-700 flex items-center font-medium transition-colors">
                      看更多 <ChevronRight size={16} className="text-secondary-500" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
             {QUICK_LINKS.map((link, idx) => (
               <div key={idx} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-center space-x-3 cursor-pointer hover:shadow-md hover:border-primary-100 transition-all">
                 <div className="bg-primary-50 p-2 rounded-full">
                    {link.icon}
                 </div>
                 <div>
                   <div className="font-bold text-gray-800">{link.title}</div>
                   <div className="text-xs text-gray-500">{link.subtitle}</div>
                 </div>
               </div>
             ))}
          </div>

        </div>

        {/* Right Banners (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
           {/* Banner 1 */}
           <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg h-40 flex items-center justify-center relative overflow-hidden group cursor-pointer shadow-sm border border-primary-100">
             <div className="text-center z-10">
                <h3 className="text-primary-900 font-bold text-xl mb-1">臺灣集中保管結算所</h3>
                <span className="inline-block bg-secondary-500 text-white text-xs px-2 py-1 rounded-full">114年招募</span>
                <p className="text-primary-800 mt-2 font-bold text-2xl group-hover:scale-110 transition-transform">集保徵讚</p>
             </div>
             <div className="absolute right-[-20px] bottom-[-20px] w-32 h-32 bg-secondary-300 rounded-full opacity-20"></div>
           </div>

           {/* Banner 2 - Updated to Coupang Logistics Driver Recruitment */}
           <div className="bg-gradient-to-r from-secondary-400 to-secondary-500 rounded-lg h-48 flex items-center relative overflow-hidden group cursor-pointer shadow-sm">
             <div className="w-2/3 p-4 z-10">
               <div className="text-xs font-bold text-primary-900 mb-1">酷澎 Coupang 物流中心</div>
               <h3 className="text-2xl font-black text-white leading-tight mb-2 drop-shadow-sm">酷澎物流司機大募集</h3>
               <ul className="text-sm font-bold text-primary-900 space-y-1">
                 <li>★領先業界高額獎金!</li>
                 <li>★免自備車、排班彈性!</li>
               </ul>
             </div>
             <div className="absolute right-0 bottom-0 h-full w-1/3">
                <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop" alt="Coupang Driver" className="h-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-r from-secondary-500/50 to-transparent"></div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default PromoContent;
