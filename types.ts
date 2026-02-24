
import React from 'react';

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface Banner {
  id: number | string;
  image: string;
  title: string;
  subtitle: string;
  buttonText?: string;
  link: string;
  overlayColor: string;
  overlayOpacity: number;
}

export interface DynamicPage {
  id: string;
  title: string;
  content: string;
  slug: string;
  showInMenu?: boolean;
}

export interface SiteSettings {
  logoUrl: string;
  brandName: string;
  bannerInterval?: number;
  loginLink?: {
    text: string;
    color: string;
    fontSize: number;
    url: string;
  };
}

export interface TabItem {
  id: string;
  label: string;
  content: {
    imageUrl: string;
    articles: string[];
  };
}

export interface QuickLinkItem {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  color: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}
