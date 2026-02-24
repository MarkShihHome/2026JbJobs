
import React, { useState, useEffect } from 'react';
import { SUB_NAV_ITEMS, INITIAL_SETTINGS } from '../constants';
import { Menu, Bell, HelpCircle, ShieldCheck } from 'lucide-react';
import { SiteStore } from '../data/siteStore';
import { DynamicPage } from '../types';

interface HeaderProps {
  onAdminClick?: () => void;
  onNavigate?: (page: string) => void;
  currentPage?: string;
}

const Header: React.FC<HeaderProps> = ({ onAdminClick, onNavigate, currentPage = 'home' }) => {
  const [settings, setSettings] = useState(INITIAL_SETTINGS);
  const [pages, setPages] = useState<DynamicPage[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const data = await SiteStore.getData();
      if (data.settings) setSettings(data.settings);
      if (data.pages) setPages(data.pages);
    };
    loadData();

    const handleDataChange = (event: any) => {
      if (event.detail) {
        if (event.detail.settings) setSettings(event.detail.settings);
        if (event.detail.pages) setPages(event.detail.pages);
      }
    };
    window.addEventListener('site-data-updated', handleDataChange);
    return () => {
      window.removeEventListener('site-data-updated', handleDataChange);
    };
  }, []);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 border-t-4 border-primary-900">
      {/* Top Utility Bar */}
      <div className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-10 flex items-center justify-between text-sm text-gray-600">
          <div className="flex space-x-4 overflow-x-auto no-scrollbar">
             {SUB_NAV_ITEMS.map((item) => (
               <a key={item.label} href={item.href} className="hover:text-primary-700 whitespace-nowrap flex items-center transition-colors">
                 {item.label}
                 {item.label === 'APP' && <span className="ml-1 text-xs">▼</span>}
               </a>
             ))}
          </div>
          <div className="flex items-center space-x-4 shrink-0">
             <button onClick={onAdminClick} className="text-gray-400 hover:text-primary-700 transition-colors flex items-center gap-1">
               <ShieldCheck size={16} /> 後台登入
             </button>
             <button className="hover:text-primary-700 transition-colors"><HelpCircle size={18} /></button>
             <button className="hover:text-primary-700 transition-colors"><Bell size={18} /></button>
             <a 
               href={settings.loginLink?.url || '#'} 
               className="hover:opacity-80 transition-opacity font-bold"
               style={{ 
                 color: settings.loginLink?.color, 
                 fontSize: `${settings.loginLink?.fontSize}px` 
               }}
             >
               {settings.loginLink?.text || '登入/註冊'}
             </a>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-6">
          {/* Brand Logo & Name */}
          <button onClick={() => onNavigate?.('home')} className="flex items-center gap-3 group text-left">
            {settings.logoUrl ? (
              <div className="w-11 h-11 shrink-0 rounded-full overflow-hidden border-2 border-secondary-400 shadow-sm transition-transform group-hover:scale-105">
                <img src={settings.logoUrl} alt="Logo" className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className="relative w-11 h-11 shrink-0 transition-transform group-hover:scale-105 duration-300">
                 <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm">
                   <defs>
                     <linearGradient id="jbGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                       <stop offset="0%" stopColor="#1e3a8a" />
                       <stop offset="100%" stopColor="#1d4ed8" />
                     </linearGradient>
                   </defs>
                   <circle cx="50" cy="50" r="48" fill="url(#jbGradient)" stroke="#fbbf24" strokeWidth="4" />
                   <text x="50" y="68" fontSize="48" fontFamily="serif" fontWeight="bold" fill="#fbbf24" textAnchor="middle" letterSpacing="-1">JB</text>
                 </svg>
              </div>
            )}
            
            <div className="flex items-baseline tracking-tight">
              <span className="text-3xl font-bold text-primary-900">
                {settings.brandName.substring(0, 2)}
              </span>
              <span className="text-xl font-normal text-gray-600 ml-1">
                {settings.brandName.substring(2)}
              </span>
            </div>
          </button>
          
          <nav className="hidden md:flex space-x-6">
            {pages.filter(p => p.showInMenu !== false).map((page) => (
              <button 
                key={page.id} 
                onClick={() => onNavigate?.(page.slug)}
                className={`text-lg font-medium px-2 py-1 relative transition-colors ${
                  currentPage === page.slug ? 'text-primary-800' : 'text-gray-600 hover:text-primary-700'
                }`}
              >
                {page.title}
                {currentPage === page.slug && <div className="absolute bottom-0 left-0 w-full h-1 bg-secondary-400 rounded-full mt-1"></div>}
              </button>
            ))}
          </nav>
        </div>
        
        <button className="md:hidden text-gray-600 hover:text-primary-700">
          <Menu size={24} />
        </button>
      </div>
    </header>
  );
};

export default Header;
