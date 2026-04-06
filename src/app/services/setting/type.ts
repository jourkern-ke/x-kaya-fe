export interface LiveChatContact {
  userName: string;
  url: string;
}

export interface EmailContact {
  emailAddress: string;
}

export interface FacebookContact {
  url: string;
}

export interface WhatsAppContact {
  userName: string;
  url: string;
}

export interface TelegramContact {
  userName: string;
  url: string;
}

export interface YoutubeContact {
  url: string;
}

export interface TikTokContact {
  username: string;
  url: string;
}

export interface PageSetting {
  logoUrl: string;
  faviconUrl: string;
  canonical: string;
  domain: string;
  googleVerificationSite: string;
  googleAnalytics: string;
  ampPageRedirect: string;
  ampTag: string;
  liveChat: string;
  metaPixel: string;
  metaTitle: string;
  metaKeywords: string;
  metaDescription: string;
  customScript: string;
  robotsTxt: string;
}

export interface ContactSetting {
  liveChat: LiveChatContact;
  email: EmailContact;
  facebook: FacebookContact;
  whatsApp: WhatsAppContact;
  telegram: TelegramContact;
  youtube: YoutubeContact;
  tiktok: TikTokContact;
}

export interface SiteSetting {
  id: number;
  pageSetting: PageSetting;
  contactSetting: ContactSetting;
  menu?: any[];
}
