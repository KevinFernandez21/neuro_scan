export interface PlatformInfo {
  platform: string;
  icon: string;
  color: string;
  badge: string;
  title: string;
}

export type PlatformType = 'youtube' | 'tiktok' | 'instagram' | 'twitter' | 'facebook' | 'image' | 'video' | 'audio' | 'generic';
