
import React, { useState, useEffect } from 'react';
import { Lock, User, Eye, EyeOff, ShieldCheck, ArrowLeft } from 'lucide-react';
import { getStoredAuth } from '../config/auth';

interface LoginProps {
  onLogin: () => void;
  onCancel: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onCancel }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const storedCreds = await getStoredAuth();

      setTimeout(() => {
        if (username === storedCreds.username && password === storedCreds.password) {
          onLogin();
        } else {
          setError('帳號或密碼錯誤，請重新輸入。');
          setIsLoading(false);
        }
      }, 800);
    } catch (err) {
      setError('連線錯誤，請稍後再試。');
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[110] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-[440px] rounded-[32px] shadow-2xl overflow-hidden animate-fade-in-up">
        {/* Header Decor */}
        <div className="bg-[#1e3a8a] p-10 text-center relative overflow-hidden">
          {/* Decorative Circle */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-x-4 translate-y-4"></div>
          
          <div className="relative z-10">
            <div className="inline-flex bg-white/10 p-5 rounded-2xl mb-6 border border-white/20 shadow-inner">
               <ShieldCheck className="text-secondary-400" size={48} />
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight">管理系統登入</h2>
            <p className="text-blue-200/80 text-sm mt-2 font-medium">請輸入您的管理權限帳號</p>
          </div>
        </div>

        <div className="px-10 py-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 text-red-500 text-xs p-4 rounded-2xl border border-red-100 animate-shake flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                {error}
              </div>
            )}

            <div className="space-y-5">
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-600 transition-colors">
                  <User size={22} />
                </div>
                <input 
                  type="text"
                  placeholder="帳號"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="w-full pl-14 pr-5 py-5 bg-[#f9fafb] border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all text-gray-700 font-medium placeholder:text-gray-400"
                />
              </div>

              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-600 transition-colors">
                  <Lock size={22} />
                </div>
                <input 
                  type={showPassword ? "text" : "password"}
                  placeholder="密碼"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-14 pr-14 py-5 bg-[#f9fafb] border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all text-gray-700 font-medium placeholder:text-gray-400"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className={`w-full py-5 rounded-2xl font-bold text-xl shadow-lg transform transition-all active:scale-[0.98] flex items-center justify-center gap-3 ${
                isLoading 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                : 'bg-[#2563eb] hover:bg-blue-700 text-white shadow-blue-500/20'
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                  驗證中...
                </>
              ) : '立即登入'}
            </button>
          </form>

          <button 
            onClick={onCancel}
            className="w-full mt-8 text-gray-400 hover:text-gray-600 text-base font-semibold flex items-center justify-center gap-2 transition-colors group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> 返回首頁
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
