
import { Banner, SiteSettings, DynamicPage } from '../types';
import siteData from './siteData.json';

// 初始資料
export const INITIAL_SITE_DATA = siteData;

// 資料讀寫服務 (使用 API 實現跨裝置同步)
export const SiteStore = {
  async getData() {
    try {
      const response = await fetch('/api/data');
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (e) {
      console.error("Fetch failed, using local fallback", e);
      const saved = localStorage.getItem('jb_cloud_data');
      return saved ? JSON.parse(saved) : INITIAL_SITE_DATA;
    }
  },

  async saveData(data: any) {
    try {
      // 1. 存入本地備份
      localStorage.setItem('jb_cloud_data', JSON.stringify(data));
      
      // 2. 存入伺服器 (實現跨裝置同步)
      const response = await fetch('/api/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      
      if (!response.ok) throw new Error('Server save failed');

      // 3. 發送更新事件
      window.dispatchEvent(new CustomEvent('site-data-updated', { detail: data }));
      return true;
    } catch (e) {
      console.error("Save failed", e);
      alert("儲存失敗，請檢查網路連線。");
      return false;
    }
  },

  async updateSettings(settings: SiteSettings) {
    const data = await this.getData();
    data.settings = settings;
    return await this.saveData(data);
  },

  async updateBanners(banners: Banner[]) {
    const data = await this.getData();
    data.banners = banners;
    return await this.saveData(data);
  },

  async updateAuth(auth: any) {
    const data = await this.getData();
    data.auth = auth;
    return await this.saveData(data);
  },

  async updatePages(pages: DynamicPage[]) {
    const data = await this.getData();
    data.pages = pages;
    return await this.saveData(data);
  }
};
