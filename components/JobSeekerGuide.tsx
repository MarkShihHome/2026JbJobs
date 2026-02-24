
import React from 'react';
import { Smartphone, Zap, ShieldCheck, TrendingUp, ArrowLeft, ChevronRight, Download, CheckCircle, Apple, Play } from 'lucide-react';

const JobSeekerGuide: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="bg-white min-h-screen animate-fade-in">
      {/* Hero Section - Focused on APP Download */}
      <div className="bg-primary-900 py-20 px-4 relative overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary-400 rounded-full blur-[150px] opacity-10 -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-600 rounded-full blur-[100px] opacity-20 -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 relative z-10">
          <div className="flex-1 text-center lg:text-left">
            <button 
              onClick={onBack}
              className="inline-flex items-center text-primary-200 hover:text-white mb-8 transition-colors group"
            >
              <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" />
              返回首頁
            </button>
            <div className="inline-block bg-secondary-400 text-primary-900 text-xs font-black px-3 py-1 rounded-full mb-4 uppercase tracking-wider">New Release</div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight">
              傑報派遣 APP <br/>
              <span className="text-secondary-400">隨時隨地，即刻上工</span>
            </h1>
            <p className="text-xl text-primary-100 font-medium max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
              專為求職者打造的智慧派遣工具。從找工作、報班、查薪到領獎金，一站式搞定，讓您的勞動力價值最大化。
            </p>
            
            {/* Download Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <button className="flex items-center gap-3 bg-white text-primary-900 hover:bg-secondary-400 px-6 py-3 rounded-2xl transition-all shadow-xl font-bold">
                <Apple size={24} />
                <div className="text-left">
                  <div className="text-[10px] leading-none uppercase opacity-60">Download on the</div>
                  <div className="text-lg leading-tight">App Store</div>
                </div>
              </button>
              <button className="flex items-center gap-3 bg-white text-primary-900 hover:bg-secondary-400 px-6 py-3 rounded-2xl transition-all shadow-xl font-bold">
                <Play size={24} />
                <div className="text-left">
                  <div className="text-[10px] leading-none uppercase opacity-60">Get it on</div>
                  <div className="text-lg leading-tight">Google Play</div>
                </div>
              </button>
            </div>
          </div>

          {/* APP Mockup Placeholder */}
          <div className="flex-1 relative max-w-[320px] lg:max-w-none">
            <div className="relative mx-auto w-64 h-[500px] bg-gray-900 rounded-[3rem] border-[8px] border-gray-800 shadow-2xl overflow-hidden">
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-2xl z-20"></div>
               <div className="absolute inset-0 bg-primary-50 p-4 pt-10">
                 <div className="w-full h-8 bg-primary-700 rounded-lg mb-4 flex items-center px-2">
                   <div className="w-4 h-4 rounded-full bg-secondary-400 mr-2"></div>
                   <div className="h-2 w-20 bg-white/30 rounded"></div>
                 </div>
                 <div className="space-y-3">
                   {[1,2,3].map(i => (
                     <div key={i} className="bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                       <div className="h-3 w-3/4 bg-gray-200 rounded mb-2"></div>
                       <div className="h-2 w-1/2 bg-gray-100 rounded"></div>
                     </div>
                   ))}
                 </div>
                 <div className="absolute bottom-4 left-4 right-4 h-12 bg-secondary-400 rounded-xl flex items-center justify-center font-bold text-primary-900 shadow-lg">
                   快速應徵
                 </div>
               </div>
            </div>
            {/* Floating Stats */}
            <div className="absolute -right-10 top-20 bg-white p-4 rounded-2xl shadow-2xl border border-gray-100 animate-bounce-slow">
               <div className="text-secondary-600 font-black text-2xl">5,000+</div>
               <div className="text-xs text-gray-500 font-bold">每日更新職缺</div>
            </div>
            <div className="absolute -left-10 bottom-20 bg-white p-4 rounded-2xl shadow-2xl border border-gray-100 animate-bounce-slow delay-700">
               <div className="text-primary-700 font-black text-2xl">0 延遲</div>
               <div className="text-xs text-gray-500 font-bold">即時薪資查詢</div>
            </div>
          </div>
        </div>
      </div>

      {/* App Advantages Sections */}
      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">為什麼選擇傑報 APP？</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">整合超過 30 年的人力派遣經驗，將繁瑣的求職流程簡化為指尖的操作。</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Advantage 1: Speed */}
          <div className="group bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
            <div className="w-16 h-16 bg-blue-50 text-primary-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-500">
              <Zap size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">秒速報班</h3>
            <p className="text-gray-500 leading-relaxed text-sm">看到喜歡的職缺，點擊即可完成報班，不再需要繁瑣的電話確認與等待。</p>
          </div>

          {/* Advantage 2: Transparency */}
          <div className="group bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
            <div className="w-16 h-16 bg-amber-50 text-secondary-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-secondary-400 group-hover:text-primary-900 transition-colors duration-500">
              <TrendingUp size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">薪資透明</h3>
            <p className="text-gray-500 leading-relaxed text-sm">隨時查看已領、待領薪資明細，每一分汗水換來的收入都清清楚楚。</p>
          </div>

          {/* Advantage 3: Smart Match */}
          <div className="group bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors duration-500">
              <Smartphone size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">精準推薦</h3>
            <p className="text-gray-500 leading-relaxed text-sm">根據您的偏好與地區，自動推送最適合您的派遣職缺，找工作不再大海撈針。</p>
          </div>

          {/* Advantage 4: Security */}
          <div className="group bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
            <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-red-600 group-hover:text-white transition-colors duration-500">
              <ShieldCheck size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">實名認證</h3>
            <p className="text-gray-500 leading-relaxed text-sm">傑報官方直營，所有職缺皆經嚴格審核，杜絕求職詐騙，保障您的合法權益。</p>
          </div>

        </div>

        {/* Feature Highlights Grid */}
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
             <div className="bg-primary-50 p-10 rounded-[3rem] border border-primary-100">
               <h3 className="text-3xl font-black text-primary-900 mb-8">派遣 APP 獨家特色</h3>
               <div className="space-y-6">
                 {[
                   { title: '排班日曆', desc: '視覺化管理您的工作計畫，避免排班衝突。', icon: <CheckCircle className="text-secondary-500" /> },
                   { title: '即時通知', desc: '新職缺、發薪通知、報班成功訊息即時推播。', icon: <CheckCircle className="text-secondary-500" /> },
                   { title: '一鍵領現', desc: '特定職缺支援領現功能，資金運用更靈活。', icon: <CheckCircle className="text-secondary-500" /> },
                   { title: '會員等級', desc: '工作天數累計越高，享有更優渥的獎金機制。', icon: <CheckCircle className="text-secondary-500" /> },
                 ].map((feat, idx) => (
                   <div key={idx} className="flex gap-4">
                     <div className="mt-1">{feat.icon}</div>
                     <div>
                       <h4 className="font-bold text-primary-800 text-lg">{feat.title}</h4>
                       <p className="text-gray-600">{feat.desc}</p>
                     </div>
                   </div>
                 ))}
               </div>
             </div>
          </div>
          <div className="order-1 lg:order-2 space-y-6">
            <h3 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight">不僅是工具，更是您的 <span className="text-primary-700">職涯助攻手</span></h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              在現代快節奏的社會，靈活的派遣工作已成為許多人的首選。傑報 APP 讓您在追求收入的同時，也能掌握生活的節奏。不論是學生打工、二度就業或尋求斜槓機會，這裡都有屬於您的位置。
            </p>
            <div className="pt-4">
               <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-lg border border-gray-100">
                  <div className="w-12 h-12 bg-secondary-100 text-secondary-700 rounded-xl flex items-center justify-center font-black">10W+</div>
                  <div>
                    <div className="font-bold text-gray-800">已累積下載</div>
                    <div className="text-xs text-gray-500">全台最多求職者使用的派遣 APP</div>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-32 text-center bg-primary-900 rounded-[3rem] py-16 px-8 relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
           <div className="relative z-10">
             <h3 className="text-3xl md:text-5xl font-black text-white mb-8">現在就加入傑報，開啟您的靈活職涯</h3>
             <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <button className="w-full sm:w-auto bg-secondary-400 hover:bg-secondary-500 text-primary-900 font-black py-5 px-12 rounded-full shadow-2xl transition-all transform hover:scale-105 flex items-center justify-center text-xl">
                  立即免費下載 APP <Download size={24} className="ml-2" />
                </button>
                <button 
                  onClick={onBack}
                  className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white font-bold py-5 px-12 rounded-full transition-all flex items-center justify-center text-xl border border-white/20"
                >
                  先去官網逛逛
                </button>
             </div>
             <p className="text-primary-300 mt-8 text-sm font-medium">支援 iOS 12.0+ 與 Android 7.0+ 版本</p>
           </div>
        </div>
      </div>

      <footer className="bg-gray-50 py-12 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 text-center">
           <div className="flex justify-center items-center space-x-6 mb-8 text-primary-300">
             <Smartphone size={24} />
             <Zap size={24} />
             <ShieldCheck size={24} />
           </div>
           <p className="text-gray-400 text-sm">© 2025 傑報人力銀行派遣系統 · 智慧、便捷、安心</p>
        </div>
      </footer>
    </div>
  );
};

export default JobSeekerGuide;
