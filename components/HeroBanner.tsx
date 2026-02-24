
import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Edit3, Save, Trash2, Plus, RotateCcw, Folder, Link as LinkIcon, Upload, Loader2 } from 'lucide-react';
import { SYSTEM_IMAGES } from '../constants';
import { Banner } from '../types';
import { SiteStore, INITIAL_SITE_DATA } from '../data/siteStore';
import { compressImage } from '../services/imageService';

const INITIAL_BANNERS = INITIAL_SITE_DATA.banners;

const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20MB

const HeroBanner: React.FC<{ isReadOnly?: boolean }> = ({ isReadOnly = false }) => {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [intervalTime, setIntervalTime] = useState(6000);
  const [current, setCurrent] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const X = ({ size, className }: { size?: number, className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
  );

  // 初始化載入資料
  useEffect(() => {
    const initData = async () => {
      const data = await SiteStore.getData();
      setBanners(data.banners || INITIAL_BANNERS);
      if (data.settings?.bannerInterval) {
        setIntervalTime(data.settings.bannerInterval * 1000);
      }
      setIsLoading(false);
    };
    initData();

    // 監聽資料更新事件
    const handleSync = (event: any) => {
      if (event.detail) {
        if (event.detail.banners) {
          setBanners(event.detail.banners);
        }
        if (event.detail.settings?.bannerInterval) {
          setIntervalTime(event.detail.settings.bannerInterval * 1000);
        }
      }
    };
    window.addEventListener('site-data-updated', handleSync);
    return () => window.removeEventListener('site-data-updated', handleSync);
  }, []);

  // 自動輪播 - 僅在唯讀模式(前台)且非編輯中時執行
  useEffect(() => {
    if (!isReadOnly || isEditing || banners.length <= 1 || isLoading) return;
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % banners.length);
    }, intervalTime);
    return () => clearInterval(timer);
  }, [banners.length, isEditing, isLoading, intervalTime, isReadOnly]);

  const persistBanners = (newBanners: Banner[]) => {
    setBanners(newBanners);
    // 這裡只更新本地狀態，點擊大儲存按鈕才存入伺服器
  };

  const handleFinalSave = async () => {
    setIsLoading(true);
    const success = await SiteStore.updateBanners(banners);
    if (success) {
      alert('所有幻燈片變更已成功同步至雲端！');
      setIsEditing(false);
    }
    setIsLoading(false);
  };

  const handleFieldChange = (field: keyof Banner, value: any) => {
    const newBanners = [...banners];
    newBanners[current] = { ...newBanners[current], [field]: value };
    persistBanners(newBanners);
  };

  const handleLocalUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > MAX_FILE_SIZE) {
        alert("圖片大小超過 20MB 限制。");
        return;
      }
      setIsUploading(true);
      
      try {
        // 壓縮圖片
        const compressedBlob = await compressImage(file, 1920, 0.7);
        
        const formData = new FormData();
        formData.append('image', compressedBlob, 'banner.jpg');

        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) throw new Error('Upload failed');

        const data = await response.json();
        handleFieldChange('image', data.url);
      } catch (error) {
        console.error('Banner upload failed:', error);
        alert('圖片上傳失敗');
      } finally {
        setIsUploading(false);
      }
    }
  };

  const selectFromSystem = (path: string) => {
    handleFieldChange('image', path);
    setShowGallery(false);
  };

  const addNewSlide = () => {
    const newBanner: Banner = {
      id: Date.now(),
      image: SYSTEM_IMAGES[3].path,
      title: '',
      subtitle: '',
      buttonText: '',
      link: '#',
      overlayColor: '#000000',
      overlayOpacity: 0
    };
    const newBanners = [...banners, newBanner];
    persistBanners(newBanners);
    setCurrent(newBanners.length - 1);
  };

  const removeSlide = (index?: number) => {
    if (banners.length <= 1) {
      alert('至少需要保留一張幻燈片。');
      return;
    }
    
    const targetIndex = index !== undefined ? index : current;
    if (confirm(`確定要刪除第 ${targetIndex + 1} 張幻燈片嗎？`)) {
      const newBanners = banners.filter((_, idx) => idx !== targetIndex);
      persistBanners(newBanners);
      setCurrent(0);
    }
  };

  const handleReset = async () => {
    if (confirm('確定要重置所有投影片回預設值嗎？')) {
      const success = await SiteStore.updateBanners(INITIAL_BANNERS);
      if (success) {
        setBanners(INITIAL_BANNERS);
        setCurrent(0);
        setIsEditing(false);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="w-full h-[360px] md:h-[450px] bg-gray-900 flex items-center justify-center">
        <Loader2 className="text-white animate-spin" size={48} />
      </div>
    );
  }

  const currentBanner = banners[current] || banners[0];

   return (
    <div className="relative w-full h-[360px] md:h-[450px] bg-gray-900 overflow-hidden group">
      {/* 背景圖片 */}
      <div className="absolute inset-0 transition-opacity duration-700 ease-in-out">
         {isUploading && (
           <div className="absolute inset-0 z-20 bg-black/50 flex items-center justify-center">
             <div className="text-center text-white">
               <Loader2 className="animate-spin mx-auto mb-2" />
               <p className="text-xs">處理大圖中...</p>
             </div>
           </div>
         )}
         
         {isReadOnly && currentBanner.link && currentBanner.link !== '#' ? (
           <a href={currentBanner.link} className="block w-full h-full">
             <img 
               key={currentBanner.id + (currentBanner.image.length > 100 ? currentBanner.image.substring(0, 50) : currentBanner.image)} 
               src={currentBanner.image} 
               alt="Banner" 
               className="w-full h-full object-cover" 
               loading="eager"
             />
           </a>
         ) : (
           <img 
             key={currentBanner.id + (currentBanner.image.length > 100 ? currentBanner.image.substring(0, 50) : currentBanner.image)} 
             src={currentBanner.image} 
             alt="Banner" 
             className="w-full h-full object-cover" 
             loading="eager"
           />
         )}
      </div>

      {/* 內容與編輯介面 */}
      <div className="absolute inset-0 max-w-7xl mx-auto px-4 flex flex-col justify-center text-white z-10 pointer-events-none">
        <div className="max-w-2xl pointer-events-auto">
           {isEditing ? (
             <div className="space-y-4 bg-white/10 p-5 rounded-xl backdrop-blur-lg border border-white/20 shadow-2xl max-h-[380px] overflow-y-auto custom-scrollbar animate-fade-in">
               {/* 幻燈片頁籤切換 (後台專用) */}
               {!isReadOnly && (
                 <div className="flex flex-wrap gap-2 mb-4 pb-4 border-b border-white/10">
                   <div className="w-full flex justify-between items-center mb-1">
                     <span className="text-[10px] font-black text-white/50 uppercase tracking-wider">編輯投影片序號：</span>
                     <span className="text-[10px] font-black text-secondary-400">目前正在編輯第 {current + 1} 張</span>
                   </div>
                   {banners.map((_, idx) => (
                     <div key={idx} className="relative group/tab">
                       <button 
                         onClick={() => setCurrent(idx)}
                         className={`w-9 h-9 rounded-xl text-sm font-black transition-all flex items-center justify-center ${current === idx ? 'bg-secondary-400 text-primary-900 shadow-[0_0_15px_rgba(251,191,36,0.4)] scale-110' : 'bg-white/10 hover:bg-white/20 text-white'}`}
                       >
                         {idx + 1}
                         {banners.length > 1 && (
                           <span 
                             onClick={(e) => {
                               e.stopPropagation();
                               removeSlide(idx);
                             }}
                             className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1 shadow-lg opacity-0 group-hover/tab:opacity-100 transition-opacity hover:bg-red-600"
                             title="刪除此張"
                           >
                             <X size={10} />
                           </span>
                         )}
                       </button>
                     </div>
                   ))}
                   <button 
                     onClick={addNewSlide}
                     className="w-9 h-9 rounded-xl text-sm font-black bg-green-600/30 hover:bg-green-600 text-white flex items-center justify-center border border-green-500/30 transition-all hover:scale-110"
                     title="新增投影片"
                   >
                     <Plus size={18} />
                   </button>
                 </div>
               )}

               {showGallery ? (
                 <div className="space-y-3">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-sm font-bold flex items-center gap-2">選擇系統圖片</h3>
                      <button onClick={() => setShowGallery(false)} className="text-xs bg-white/20 px-3 py-1 rounded">返回</button>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {SYSTEM_IMAGES.map((img) => (
                        <div key={img.id} onClick={() => selectFromSystem(img.path)} className="cursor-pointer border-2 border-transparent hover:border-secondary-400 rounded overflow-hidden">
                          <img src={img.path} className="w-full h-16 object-cover" />
                        </div>
                      ))}
                    </div>
                 </div>
               ) : (
                 <>
                   <div className="space-y-3">
                     <div className="flex items-center gap-2 bg-black/40 border border-white/30 rounded px-3 py-2">
                       <LinkIcon size={16} className="text-gray-400" />
                       <input 
                        type="text" value={currentBanner.link} 
                        onChange={(e) => handleFieldChange('link', e.target.value)}
                        className="flex-1 bg-transparent border-none outline-none text-sm" 
                        placeholder="點擊圖片跳轉的連結 URL"
                       />
                     </div>
                   </div>

                   <div className="grid grid-cols-2 gap-2 pt-2">
                     <button onClick={() => setShowGallery(true)} className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 font-bold py-2 rounded text-sm border border-white/10">
                       <Folder size={14} /> 圖片庫
                     </button>
                     <button onClick={() => fileInputRef.current?.click()} className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 font-bold py-2 rounded text-sm border border-white/10">
                       <Upload size={14} /> 電腦上傳
                     </button>
                     <input type="file" ref={fileInputRef} onChange={handleLocalUpload} className="hidden" accept="image/*" />
                   </div>

                   <button 
                      onClick={handleFinalSave}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-3 rounded-xl shadow-xl flex items-center justify-center gap-2 mt-2 animate-pulse hover:animate-none transition-all"
                    >
                      <Save size={20} /> 立即同步儲存至雲端
                    </button>
                 </>
               )}
             </div>
           ) : null}
        </div>
      </div>

      {/* 控制按鈕 */}
      {!isReadOnly && (
        <div className="absolute top-6 right-6 flex items-center gap-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
          {isEditing ? (
            <div className="flex bg-white/10 backdrop-blur-md p-1 rounded-full border border-white/20">
               <button onClick={handleReset} className="p-2 hover:text-secondary-400" title="重置"><RotateCcw size={16} /></button>
               <button onClick={() => removeSlide()} className="p-2 hover:text-red-400"><Trash2 size={16} /></button>
               <button onClick={addNewSlide} className="p-2 hover:text-green-400"><Plus size={16} /></button>
               <button onClick={() => setIsEditing(false)} className="bg-secondary-400 text-primary-900 p-2 rounded-full ml-1"><Save size={16} /></button>
            </div>
          ) : (
            <button onClick={() => setIsEditing(true)} className="bg-white/20 backdrop-blur-md p-3 rounded-full hover:bg-primary-600 transition-all">
              <Edit3 size={20} />
            </button>
          )}
        </div>
      )}

      {/* 箭頭導航 */}
      {!isEditing && (
        <>
          <button onClick={() => setCurrent(c => (c === 0 ? banners.length - 1 : c - 1))} className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/10 hover:bg-black/30 rounded-full z-10 backdrop-blur-sm border border-white/10"><ChevronLeft size={24} /></button>
          <button onClick={() => setCurrent(c => (c + 1) % banners.length)} className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/10 hover:bg-black/30 rounded-full z-10 backdrop-blur-sm border border-white/10"><ChevronRight size={24} /></button>
        </>
      )}

      {/* 指示點 */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
        {banners.map((_, idx) => (
          <button 
            key={idx} 
            onClick={() => setCurrent(idx)} 
            className={`transition-all flex items-center justify-center font-black text-[10px] ${
              current === idx 
                ? 'bg-secondary-400 text-primary-900 w-10 h-4 rounded-full shadow-lg' 
                : 'bg-white/40 text-white/0 hover:text-white/100 w-4 h-4 rounded-full hover:bg-white/60'
            }`}
          >
            {idx + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default HeroBanner;
