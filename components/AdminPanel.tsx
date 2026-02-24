
import React, { useState, useRef, useEffect } from 'react';
// Added User to the lucide-react imports to fix line 121
import { X, Upload, Save, Layout, Image as ImageIcon, Globe, ArrowLeft, LogOut, KeyRound, ShieldCheck, User, Loader2, Plus, Trash2, FileText, ImagePlus, RotateCcw } from 'lucide-react';
import { INITIAL_SETTINGS } from '../constants';
import HeroBanner from './HeroBanner';
import { getStoredAuth, saveAuth } from '../config/auth';
import { SiteStore, INITIAL_SITE_DATA } from '../data/siteStore';
import { DynamicPage } from '../types';
import { compressImage } from '../services/imageService';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

const AdminPanel: React.FC<{ onClose: () => void; onLogout: () => void }> = ({ onClose, onLogout }) => {
  const [settings, setSettings] = useState(INITIAL_SETTINGS);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'basic' | 'banner' | 'security' | 'pages' | 'backup'>('basic');
  const [pages, setPages] = useState<DynamicPage[]>([]);
  const [editingPage, setEditingPage] = useState<DynamicPage | null>(null);

  // 帳號管理狀態
  const [creds, setCreds] = useState({ username: '', password: '' });

  useEffect(() => {
    const loadData = async () => {
      const data = await SiteStore.getData();
      setSettings(data.settings || INITIAL_SETTINGS);
      setCreds(data.auth || { username: '', password: '' });
      setPages(data.pages || []);
      setIsLoading(false);
    };
    loadData();
  }, []);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSaveSettings = () => {
    SiteStore.updateSettings(settings);
    alert('網站設定已儲存！');
  };

  const handleSaveCreds = async () => {
    if (!creds.username.trim() || !creds.password.trim()) {
      alert('帳號與密碼不能為空！');
      return;
    }
    await saveAuth(creds.username, creds.password);
    alert('管理員登入帳密已修改成功！下次登入請使用新憑證。');
  };

  const handleSavePages = async (newPages: DynamicPage[]) => {
    setPages(newPages);
    await SiteStore.updatePages(newPages);
  };

  const handleAddPage = () => {
    const newPage: DynamicPage = {
      id: Date.now().toString(),
      title: '新頁面',
      slug: `page-${Date.now()}`,
      content: '# 新頁面內容\n\n請在此編輯內容...',
      showInMenu: true
    };
    handleSavePages([...pages, newPage]);
    setEditingPage(newPage);
  };

  const handleDeletePage = (id: string) => {
    if (confirm('確定要刪除此頁面嗎？')) {
      const newPages = pages.filter(p => p.id !== id);
      handleSavePages(newPages);
      if (editingPage?.id === id) setEditingPage(null);
    }
  };

  const handleUpdatePage = (updatedPage: DynamicPage) => {
    const newPages = pages.map(p => p.id === updatedPage.id ? updatedPage : p);
    handleSavePages(newPages);
    setEditingPage(updatedPage);
  };

  const quillRef = useRef<any>(null);

  const imageHandler = () => {
    const input = document.createElement('input');
    input.setAttribute('type', 'file');
    input.setAttribute('accept', 'image/*');
    input.click();

    input.onchange = async () => {
      const file = input.files?.[0];
      if (file) {
        setIsLoading(true);
        try {
          const compressedBlob = await compressImage(file, 1200, 0.7);
          const formData = new FormData();
          formData.append('image', compressedBlob, 'editor_image.jpg');

          const res = await fetch('/api/upload?type=editor', {
            method: 'POST',
            body: formData,
          });
          const data = await res.json();
          const quill = quillRef.current.getEditor();
          const range = quill.getSelection();
          quill.insertEmbed(range.index, 'image', data.url);
        } catch (error) {
          console.error('Editor image upload failed:', error);
          alert('圖片上傳失敗');
        } finally {
          setIsLoading(false);
        }
      }
    };
  };

  const modules = {
    toolbar: {
      container: [
        [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ 'list': 'ordered' }, { 'list': 'bullet' }],
        [{ 'color': [] }, { 'background': [] }],
        [{ 'align': [] }],
        ['link', 'image'],
        ['clean']
      ],
      handlers: {
        image: imageHandler
      }
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsLoading(true);
      try {
        const compressedBlob = await compressImage(file, 400, 0.8); // Logo doesn't need to be huge
        const formData = new FormData();
        formData.append('image', compressedBlob, 'logo.jpg');

        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) throw new Error('Upload failed');

        const data = await response.json();
        setSettings({ ...settings, logoUrl: data.url });
      } catch (error) {
        console.error('Logo upload failed:', error);
        alert('Logo 上傳失敗');
      } finally {
        setIsLoading(false);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-[100] bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin text-primary-700 mx-auto mb-4" size={48} />
          <p className="text-gray-500 font-medium">載入雲端資料中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-gray-100 flex flex-col overflow-hidden">
      {/* Top Header */}
      <div className="bg-primary-900 text-white px-6 h-16 flex items-center justify-between shadow-lg shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-secondary-400 p-2 rounded-lg text-primary-900">
            <Layout size={20} />
          </div>
          <h1 className="text-xl font-bold">系統管理後台</h1>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={onLogout} className="flex items-center gap-2 text-white/70 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-white/10">
            <LogOut size={18} /> 登出
          </button>
          <button onClick={onClose} className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Navigation */}
        <div className="w-64 bg-white border-r border-gray-200 flex flex-col shrink-0">
          <div className="p-4 border-b border-gray-100">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">功能分類管理</p>
          </div>
          <nav className="flex-1 p-2 space-y-1">
            <button 
              onClick={() => setActiveTab('basic')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'basic' ? 'bg-primary-50 text-primary-700 shadow-sm' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <Globe size={18} /> 基本設定
            </button>
            <button 
              onClick={() => setActiveTab('banner')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'banner' ? 'bg-primary-50 text-primary-700 shadow-sm' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <Layout size={18} /> 幻燈片管理
            </button>
            <button 
              onClick={() => setActiveTab('pages')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'pages' ? 'bg-primary-50 text-primary-700 shadow-sm' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <FileText size={18} /> 頁面管理
            </button>
            <button 
              onClick={() => setActiveTab('backup')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'backup' ? 'bg-primary-50 text-primary-700 shadow-sm' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <RotateCcw size={18} /> 雲端備份
            </button>
            <button 
              onClick={() => setActiveTab('security')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'security' ? 'bg-primary-50 text-primary-700 shadow-sm' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <ShieldCheck size={18} /> 帳號安全
            </button>
          </nav>
          
          <div className="p-4 border-t border-gray-100">
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-[10px] text-gray-400 font-bold mb-1">系統版本</p>
              <p className="text-xs font-black text-gray-600">v2.0.26 Build</p>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-8 bg-gray-50/50">
          <div className="max-w-4xl mx-auto">
            
            {activeTab === 'basic' && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-2xl font-black text-gray-800">基本設定</h2>
                  <p className="text-sm text-gray-400">管理網站名稱、Logo 與全站備份</p>
                </div>
                
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200 space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">品牌名稱</label>
                        <input 
                          type="text" 
                          value={settings.brandName} 
                          onChange={(e) => setSettings({...settings, brandName: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none transition-all bg-gray-50 focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">幻燈片輪播時間 (秒)</label>
                        <div className="flex items-center gap-3">
                          <input 
                            type="number" 
                            min="1"
                            max="60"
                            value={settings.bannerInterval || 6} 
                            onChange={(e) => setSettings({...settings, bannerInterval: parseInt(e.target.value) || 6})}
                            className="w-24 px-4 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none transition-all bg-gray-50 focus:bg-white"
                          />
                          <span className="text-sm text-gray-400 font-medium">秒 (建議 5-10 秒)</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-3">LOGO 修改</label>
                      <div className="flex flex-col items-center gap-4 p-6 border-2 border-dashed border-gray-200 rounded-3xl bg-gray-50 group hover:border-primary-400 transition-colors">
                        <div className="w-24 h-24 rounded-full bg-white shadow-md overflow-hidden flex items-center justify-center border border-gray-100 relative group">
                          {settings.logoUrl ? (
                            <img src={settings.logoUrl} alt="Logo Preview" className="w-full h-full object-cover" />
                          ) : (
                            <ImageIcon size={32} className="text-gray-300" />
                          )}
                        </div>
                        <input type="file" ref={fileInputRef} onChange={handleLogoUpload} className="hidden" accept="image/*" />
                        <button onClick={() => fileInputRef.current?.click()} className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-bold text-primary-700 hover:bg-primary-50 transition-all flex items-center gap-2 shadow-sm">
                          <Upload size={14} /> 點擊更換標誌
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                      <User size={18} className="text-primary-600" /> 登入/註冊連結設定
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-400 uppercase mb-1">連結文字</label>
                          <input 
                            type="text" 
                            value={settings.loginLink?.text || ''} 
                            onChange={(e) => setSettings({...settings, loginLink: { ...settings.loginLink!, text: e.target.value }})}
                            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-400 uppercase mb-1">連結網址</label>
                          <input 
                            type="text" 
                            value={settings.loginLink?.url || '#'} 
                            onChange={(e) => setSettings({...settings, loginLink: { ...settings.loginLink!, url: e.target.value }})}
                            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                          />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">字體顏色</label>
                            <div className="flex gap-2">
                              <input 
                                type="color" 
                                value={settings.loginLink?.color || '#1e3a8a'} 
                                onChange={(e) => setSettings({...settings, loginLink: { ...settings.loginLink!, color: e.target.value }})}
                                className="h-10 w-10 rounded-lg cursor-pointer border-none p-0 overflow-hidden"
                              />
                              <input 
                                type="text" 
                                value={settings.loginLink?.color || '#1e3a8a'} 
                                onChange={(e) => setSettings({...settings, loginLink: { ...settings.loginLink!, color: e.target.value }})}
                                className="flex-1 px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-xs font-mono"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">字體大小 (px)</label>
                            <input 
                              type="number" 
                              value={settings.loginLink?.fontSize || 14} 
                              onChange={(e) => setSettings({...settings, loginLink: { ...settings.loginLink!, fontSize: parseInt(e.target.value) || 14 }})}
                              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                            />
                          </div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-center">
                          <span style={{ 
                            color: settings.loginLink?.color, 
                            fontSize: `${settings.loginLink?.fontSize}px`,
                            fontWeight: 'bold'
                          }}>
                            {settings.loginLink?.text || '預覽文字'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-100 flex flex-col md:flex-row gap-4">
                    <button onClick={handleSaveSettings} className="flex-1 bg-primary-700 hover:bg-primary-800 text-white font-black py-4 rounded-2xl shadow-lg shadow-primary-700/20 transition-all flex items-center justify-center gap-3 text-lg">
                      <Save size={22} /> 儲存並同步至雲端
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'banner' && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-2xl font-black text-gray-800">幻燈片管理</h2>
                  <p className="text-sm text-gray-400">編輯、新增或刪除首頁輪播圖</p>
                </div>
                
                <div className="bg-white p-2 rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
                  <HeroBanner isReadOnly={false} />
                </div>
                
                <div className="bg-secondary-50 p-6 rounded-2xl border border-secondary-100 flex gap-4 items-start">
                  <div className="bg-secondary-400 p-2 rounded-lg text-primary-900">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-primary-900">操作小提示</h4>
                    <p className="text-xs text-primary-800/70 mt-1 leading-relaxed">
                      後台模式已自動暫停輪播，您可以點擊上方的數字頁籤切換不同幻燈片進行編輯。編輯完成後請記得點擊「立即同步儲存至雲端」以更新前台顯示。
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'pages' && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-2xl font-black text-gray-800">頁面管理</h2>
                  <button 
                    onClick={handleAddPage}
                    className="bg-primary-700 hover:bg-primary-800 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-all shadow-md"
                  >
                    <Plus size={18} /> 新增頁面
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Page List */}
                  <div className="lg:col-span-1 space-y-2">
                    {pages.map(page => (
                      <div 
                        key={page.id}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex justify-between items-center group ${editingPage?.id === page.id ? 'bg-primary-50 border-primary-200 shadow-sm' : 'bg-white border-gray-100 hover:border-primary-200'}`}
                        onClick={() => setEditingPage(page)}
                      >
                        <div>
                          <p className="font-bold text-gray-800">{page.title}</p>
                          <p className="text-[10px] text-gray-400 font-mono">/{page.slug}</p>
                        </div>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeletePage(page.id);
                          }}
                          className="text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Editor */}
                  <div className="lg:col-span-2">
                    {editingPage ? (
                      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-200 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">頁面標題</label>
                            <input 
                              type="text" 
                              value={editingPage.title}
                              onChange={(e) => handleUpdatePage({...editingPage, title: e.target.value})}
                              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">網址路徑 (Slug)</label>
                            <input 
                              type="text" 
                              value={editingPage.slug}
                              onChange={(e) => handleUpdatePage({...editingPage, slug: e.target.value})}
                              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all font-mono"
                            />
                          </div>
                        </div>
                        <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
                          <input 
                            type="checkbox" 
                            id="showInMenu"
                            checked={editingPage.showInMenu ?? true}
                            onChange={(e) => handleUpdatePage({...editingPage, showInMenu: e.target.checked})}
                            className="w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                          />
                          <label htmlFor="showInMenu" className="text-sm font-bold text-gray-700 cursor-pointer">
                            在首頁導覽選單中顯示
                          </label>
                          <span className="text-[10px] text-gray-400 ml-auto">
                            {editingPage.showInMenu ?? true ? '已啟用' : '隱藏 (僅能透過網址存取)'}
                          </span>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-400 uppercase mb-1">頁面內容 (視覺化編輯器)</label>
                          <div className="quill-editor-container">
                            <ReactQuill 
                              ref={quillRef}
                              theme="snow"
                              value={editingPage.content}
                              onChange={(content) => handleUpdatePage({...editingPage, content})}
                              modules={modules}
                              className="bg-white rounded-2xl overflow-hidden border border-gray-200"
                              placeholder="在此輸入頁面內容，支援圖片上傳..."
                            />
                          </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                          <p className="text-[10px] font-black text-gray-400 uppercase mb-2">預覽內容 (HTML)</p>
                          <div 
                            className="prose prose-sm max-w-none text-gray-600 line-clamp-3 overflow-hidden"
                            dangerouslySetInnerHTML={{ __html: editingPage.content }}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-gray-400 bg-white/50 border-2 border-dashed border-gray-200 rounded-3xl p-12">
                        <FileText size={48} className="mb-4 opacity-20" />
                        <p className="font-bold">請選擇或新增一個頁面進行編輯</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'backup' && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-2xl font-black text-gray-800">雲端備份與還原</h2>
                  <p className="text-sm text-gray-400">管理系統完整資料備份</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Cloud Backup Card */}
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200 flex flex-col h-full">
                    <div className="bg-primary-50 w-16 h-16 rounded-2xl flex items-center justify-center text-primary-700 mb-6">
                      <Globe size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">雲端同步備份</h3>
                    <p className="text-gray-500 text-sm mb-8 leading-relaxed">
                      將目前的系統設定、幻燈片內容（含連結）、頁面內容等所有資料同步至雲端伺服器。這將確保您的資料在不同裝置間保持一致。
                    </p>
                    <div className="mt-auto">
                      <button 
                        onClick={handleSaveSettings}
                        className="w-full bg-primary-700 hover:bg-primary-800 text-white font-black py-4 rounded-2xl shadow-lg shadow-primary-700/20 transition-all flex items-center justify-center gap-3"
                      >
                        <Save size={20} /> 立即執行雲端備份
                      </button>
                    </div>
                  </div>

                  {/* Local Backup Card */}
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200 flex flex-col h-full">
                    <div className="bg-secondary-50 w-16 h-16 rounded-2xl flex items-center justify-center text-secondary-600 mb-6">
                      <Upload size={32} className="rotate-180" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">下載本地備份</h3>
                    <p className="text-gray-500 text-sm mb-8 leading-relaxed">
                      匯出完整的系統資料為 JSON 檔案下載至您的電腦。此備份包含所有幻燈片連結與頁面內容，可用於日後系統還原。
                    </p>
                    <div className="mt-auto">
                      <button 
                        onClick={async () => {
                          const data = await SiteStore.getData();
                          const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = `jb_system_backup_${new Date().toISOString().split('T')[0]}.json`;
                          a.click();
                        }}
                        className="w-full bg-white border-2 border-gray-200 text-gray-700 hover:bg-gray-50 font-black py-4 rounded-2xl transition-all flex items-center justify-center gap-3"
                      >
                        <Upload size={20} className="rotate-180" /> 下載備份檔案
                      </button>
                    </div>
                  </div>
                </div>

                {/* Restore Section */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="bg-red-50 w-12 h-12 rounded-xl flex items-center justify-center text-red-600">
                      <RotateCcw size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">系統還原</h3>
                      <p className="text-xs text-gray-400">從先前下載的備份檔案恢復系統</p>
                    </div>
                  </div>
                  
                  <div className="bg-red-50/50 border border-red-100 p-6 rounded-2xl mb-8">
                    <p className="text-sm text-red-800 leading-relaxed">
                      <strong>警告：</strong>還原操作將會覆蓋目前雲端與本地的所有設定、幻燈片及頁面內容。請確保您選擇的是正確的備份檔案。
                    </p>
                  </div>

                  <button 
                    onClick={() => {
                      const input = document.createElement('input');
                      input.type = 'file';
                      input.accept = '.json';
                      input.onchange = async (e: any) => {
                        const file = e.target.files[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = async (event: any) => {
                            try {
                              const data = JSON.parse(event.target.result);
                              if (confirm('確定要還原此備份嗎？這將覆蓋現有所有設定、幻燈片連結與頁面內容。')) {
                                await SiteStore.saveData(data);
                                window.location.reload();
                              }
                            } catch (err) {
                              alert('無效的備份檔案格式');
                            }
                          };
                          reader.readAsText(file);
                        }
                      };
                      input.click();
                    }}
                    className="w-full md:w-auto px-8 bg-red-600 hover:bg-red-700 text-white font-black py-4 rounded-2xl shadow-lg shadow-red-600/20 transition-all flex items-center justify-center gap-3"
                  >
                    <Upload size={20} /> 選擇檔案並開始還原
                  </button>
                </div>

                <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex gap-4 items-start">
                  <div className="bg-blue-500 p-2 rounded-lg text-white">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-blue-900">備份包含內容說明</h4>
                    <ul className="text-xs text-blue-800/70 mt-2 space-y-1 list-disc ml-4">
                      <li>全站基本設定（品牌名稱、Logo 路徑、輪播時間）</li>
                      <li>所有幻燈片圖片路徑、標題、副標題及<strong>點擊連結</strong></li>
                      <li>所有自定義頁面內容（HTML 格式）與網址路徑</li>
                      <li>登入/註冊連結之文字、顏色、大小與網址</li>
                      <li>管理員帳號與密碼設定</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-2xl font-black text-gray-800">帳號安全</h2>
                  <p className="text-sm text-gray-400">修改管理員登入憑證</p>
                </div>
                
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200 max-w-md">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">管理員帳號</label>
                      <div className="relative">
                        <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input 
                          type="text" 
                          value={creds.username} 
                          onChange={(e) => setCreds({...creds, username: e.target.value})}
                          className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-red-500 outline-none transition-all bg-gray-50 focus:bg-white"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">新登入密碼</label>
                      <div className="relative">
                        <KeyRound size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input 
                          type="password" 
                          value={creds.password} 
                          onChange={(e) => setCreds({...creds, password: e.target.value})}
                          className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-red-500 outline-none transition-all bg-gray-50 focus:bg-white"
                          placeholder="設定新密碼"
                        />
                      </div>
                    </div>
                    <button onClick={handleSaveCreds} className="w-full bg-gray-900 hover:bg-black text-white font-black py-4 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3">
                      <Save size={20} /> 更新帳密資訊
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="bg-white border-t border-gray-200 p-4 shrink-0 flex justify-center">
         <button onClick={onClose} className="flex items-center gap-2 text-gray-500 hover:text-primary-700 font-bold transition-all">
           <ArrowLeft size={18} /> 返回網站首頁
         </button>
      </div>
    </div>
  );
};

export default AdminPanel;
