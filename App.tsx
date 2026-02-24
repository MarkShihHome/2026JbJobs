
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import HeroSearch from './components/HeroSearch';
import PromoContent from './components/PromoContent';
import AdminPanel from './components/AdminPanel';
import Login from './components/Login';
import DynamicPageContent from './components/DynamicPageContent';
import { ArrowRight, MapPin, Clock, DollarSign } from 'lucide-react';
import { SiteStore } from './data/siteStore';
import { DynamicPage } from './types';

// Mock data for logistics jobs
const LOGISTICS_JOBS = [
  {
    title: "【蝦皮購物】北區理貨員 (大園/蘆竹倉庫)",
    company: "新加坡商全能物流股份有限公司台灣分公司",
    location: "桃園市大園區",
    experience: "不拘",
    salary: "月薪 32,000~45,000元",
    tags: ["伙食津貼", "團保", "加班費"],
    time: "3小時前"
  },
  {
    title: "【酷澎 Coupang】物流作業員 - 早/中/晚班 (冷氣倉)",
    company: "酷澎股份有限公司",
    location: "桃園市大園區",
    experience: "不拘",
    salary: "時薪 190~210元",
    tags: ["績效獎金", "免費交通車", "固定班別"],
    time: "剛剛"
  },
  {
    title: "MOMO 電商理貨員 - 雙北自動化倉儲",
    company: "富邦媒體科技股份有限公司",
    location: "新北市三重區",
    experience: "不拘",
    salary: "月薪 30,000~38,000元",
    tags: ["年終獎金", "三節禮金", "生日禮金"],
    time: "1小時前"
  }
];

function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [pages, setPages] = useState<DynamicPage[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('jb_is_logged_in') === 'true';
  });

  useEffect(() => {
    const loadData = async () => {
      const data = await SiteStore.getData();
      if (data.pages) setPages(data.pages);
    };
    loadData();

    const handleDataChange = (event: any) => {
      if (event.detail && event.detail.pages) {
        setPages(event.detail.pages);
      }
    };
    window.addEventListener('site-data-updated', handleDataChange);
    return () => {
      window.removeEventListener('site-data-updated', handleDataChange);
    };
  }, []);

  const handleAdminClick = () => {
    if (isLoggedIn) {
      setIsAdminOpen(true);
    } else {
      setIsLoginOpen(true);
    }
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem('jb_is_logged_in', 'true');
    setIsLoginOpen(false);
    setIsAdminOpen(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('jb_is_logged_in');
    setIsAdminOpen(false);
  };

  const navigateTo = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activePage = pages.find(p => p.slug === currentPage);

  return (
    <div className="min-h-screen bg-primary-50 font-sans text-gray-900 pb-20">
      {/* Admin Panel Overlay */}
      {isAdminOpen && isLoggedIn && (
        <AdminPanel onClose={() => setIsAdminOpen(false)} onLogout={handleLogout} />
      )}
      
      {/* Main Content (Hidden when Admin is open but still mounted for real-time updates) */}
      <div className={isAdminOpen && isLoggedIn ? 'hidden' : 'block'}>
        <Header 
          onAdminClick={handleAdminClick} 
          onNavigate={navigateTo} 
          currentPage={currentPage}
        />
        
        {/* Auth Modal */}
        {isLoginOpen && <Login onLogin={handleLogin} onCancel={() => setIsLoginOpen(false)} />}

        <main>
          {activePage ? (
            <DynamicPageContent page={activePage} onBack={() => navigateTo('home')} />
          ) : currentPage === 'home' ? (
            <>
              {/* Banner Section */}
              <HeroBanner isReadOnly={true} />
              
              {/* Search Section */}
              <HeroSearch />
              
              <PromoContent />

              {/* Suitable Jobs Section Header */}
              <div className="max-w-7xl mx-auto px-4 mt-8 mb-4">
                <div className="flex items-center space-x-3 mb-6">
                   <div className="w-1.5 h-8 bg-gradient-to-b from-primary-600 to-primary-800 rounded-full"></div>
                   <div>
                     <h2 className="text-2xl font-bold text-gray-800">適合你的好工作</h2>
                     <p className="text-sm text-gray-500">根據你的瀏覽紀錄推薦：蝦皮、酷澎、MOMO 理貨專區</p>
                   </div>
                </div>
                
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                   {LOGISTICS_JOBS.map((job, i) => (
                      <div key={i} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-primary-200 transition-all cursor-pointer group flex flex-col h-full">
                        <div className="flex justify-between items-start mb-2">
                           <span className="text-primary-700 font-bold text-lg group-hover:text-primary-900 transition-colors line-clamp-2 flex-1 mr-2">
                             {job.title}
                           </span>
                           <span className="text-[10px] text-gray-400 bg-gray-50 px-2 py-1 rounded shrink-0">{job.time}</span>
                        </div>
                        
                        <div className="text-gray-600 text-sm font-medium mb-4 group-hover:text-gray-800 line-clamp-1">
                          {job.company}
                        </div>
                        
                        <div className="flex flex-wrap gap-2 mb-4 mt-auto">
                           <span className="flex items-center bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded border border-gray-200">
                              <MapPin size={12} className="mr-1" /> {job.location}
                           </span>
                           <span className="flex items-center bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded border border-gray-200">
                              <Clock size={12} className="mr-1" /> {job.experience}
                           </span>
                           <span className="flex items-center bg-secondary-50 text-secondary-700 text-xs px-2 py-1 rounded border border-secondary-100 font-bold">
                              <DollarSign size={12} className="mr-0.5" /> {job.salary}
                           </span>
                        </div>
                        
                        <hr className="border-gray-100 mb-3" />
                        
                        <div className="flex items-center justify-between text-sm text-gray-500">
                           <div className="flex flex-wrap gap-x-2">
                              {job.tags.slice(0, 2).map((tag, idx) => (
                                <span key={idx} className="flex items-center gap-1">
                                  <span className="w-1 h-1 rounded-full bg-secondary-400"></span>
                                  {tag}
                                </span>
                              ))}
                           </div>
                           <ArrowRight size={16} className="text-gray-300 group-hover:text-primary-500 transition-colors" />
                        </div>
                      </div>
                   ))}
                </div>
                
                <div className="mt-10 text-center">
                   <button className="bg-white text-primary-700 border border-primary-200 hover:bg-primary-50 hover:border-primary-300 font-bold py-3 px-8 rounded-full shadow-sm transition-all flex items-center justify-center mx-auto group">
                     登入看更多理貨/物流職缺 <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                   </button>
                </div>

              </div>
            </>
          ) : (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">找不到頁面</h2>
              <button onClick={() => navigateTo('home')} className="text-primary-700 font-bold hover:underline">返回首頁</button>
            </div>
          )}
        </main>

        <footer className="bg-white mt-16 py-8 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
            <p>© 2025 JB Job Bank. All rights reserved.</p>
            <p className="mt-2 text-xs text-gray-400">FaceMark系統規劃中。</p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
