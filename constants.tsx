
import React from 'react';
import { MapPin, Search } from 'lucide-react';
import { NavItem, TabItem, QuickLinkItem, SiteSettings } from './types';

// 模擬系統圖片資料夾內容
export const SYSTEM_IMAGES = [
  { id: 'img-1', name: '職涯訪談', path: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=1200&auto=format&fit=crop' },
  { id: 'img-2', name: '金融理財', path: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=1200&auto=format&fit=crop' },
  { id: 'img-3', name: '物流理貨', path: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop' },
  { id: 'img-4', name: '團隊合作', path: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop' },
  { id: 'img-5', name: '面試諮詢', path: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=200&auto=format&fit=crop' },
  { id: 'img-6', name: '現代辦公', path: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop' },
  { id: 'img-7', name: '科技研發', path: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop' },
  { id: 'img-8', name: '客戶服務', path: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?q=80&w=1200&auto=format&fit=crop' }
];

export const INITIAL_SETTINGS: SiteSettings = {
  logoUrl: '', // 空字串表示使用預設 SVG
  brandName: '傑報人力銀行'
};

export const NAV_ITEMS: NavItem[] = [
  { label: '求職', href: 'home', active: true },
  { label: '職涯', href: '#' },
  { label: '學生', href: '#' },
  { label: '新鮮人', href: '#' },
];

export const SUB_NAV_ITEMS: NavItem[] = [];

export const HOT_KEYWORDS = [
  '蝦皮理貨員', '酷澎物流專員', '獎金王名單', '免經驗即刻上工', '蝦皮店到店', '會員獎勵金', '高薪大夜班'
];

export const CONTENT_TABS: TabItem[] = [
  {
    id: 'news',
    label: '工作快訊',
    content: {
      imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop',
      articles: [
        '【蝦皮購物】理貨職缺招募中，免經驗可，班別彈性！',
        '【一頭班】精選工作，知名連鎖企業擴大招募中...',
        '【免費報名】文組人更要學的 VIBA，就交給AI成為詠唱師...',
        '想轉職，先評估自己的轉職體態，專家教你...'
      ]
    }
  },
  {
    id: 'fresher',
    label: '新鮮人情報',
    content: {
      imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop',
      articles: [
        '2025 新鮮人起薪調查報告出爐！',
        '履歷撰寫的五大誤區，你中了幾個？',
        '面試穿搭指南：如何穿出專業感',
        '第一份工作該選大公司還是新創？'
      ]
    }
  }
];

export const QUICK_LINKS: QuickLinkItem[] = [
  {
    icon: <MapPin className="w-6 h-6 text-primary-600" />,
    title: '地區找工作',
    subtitle: '找家裡附近',
    color: 'text-primary-600'
  },
  {
    icon: <Search className="w-6 h-6 text-secondary-500" />,
    title: '轉職專專區',
    subtitle: '主題推薦好工作',
    color: 'text-secondary-500'
  }
];
