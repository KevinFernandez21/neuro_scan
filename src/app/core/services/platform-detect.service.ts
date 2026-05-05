import { Injectable } from '@angular/core';
import { PlatformInfo, PlatformType } from '../models/platform-info.model';

@Injectable({ providedIn: 'root' })
export class PlatformDetectService {

  identify(url: string): PlatformType {
    if (!url) return 'generic';
    const lower = url.toLowerCase();
    if (lower.includes('youtube.com') || lower.includes('youtu.be')) return 'youtube';
    if (lower.includes('tiktok.com')) return 'tiktok';
    if (lower.includes('instagram.com')) return 'instagram';
    if (lower.includes('twitter.com') || lower.includes('x.com')) return 'twitter';
    if (lower.includes('facebook.com') || lower.includes('fb.watch')) return 'facebook';
    if (/\.(jpe?g|png|gif|webp|bmp|svg)(\?|$)/i.test(url)) return 'image';
    if (/\.(mp4|webm|avi|mov|mkv)(\?|$)/i.test(url)) return 'video';
    if (/\.(mp3|wav|ogg|flac|aac|m4a)(\?|$)/i.test(url)) return 'audio';
    return 'generic';
  }

  extractYouTubeId(url: string): string | null {
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return match ? match[1] : null;
  }

  getPlatformInfo(platform: PlatformType): PlatformInfo {
    const map: Record<PlatformType, PlatformInfo> = {
      youtube:   { platform: 'youtube',   icon: 'fa-brands fa-youtube',     color: '#FF0000', badge: 'YOUTUBE',   title: 'Video de YouTube' },
      tiktok:    { platform: 'tiktok',    icon: 'fa-brands fa-tiktok',      color: '#00F2EA', badge: 'TIKTOK',    title: 'Video de TikTok' },
      instagram: { platform: 'instagram', icon: 'fa-brands fa-instagram',   color: '#E4405F', badge: 'INSTAGRAM', title: 'Publicación de Instagram' },
      twitter:   { platform: 'twitter',   icon: 'fa-brands fa-x-twitter',   color: '#1DA1F2', badge: 'TWITTER/X', title: 'Publicación de Twitter' },
      facebook:  { platform: 'facebook',  icon: 'fa-brands fa-facebook',    color: '#1877F2', badge: 'FACEBOOK',  title: 'Publicación de Facebook' },
      image:     { platform: 'image',     icon: 'fa-solid fa-image',        color: '#94A3B8', badge: 'IMAGEN',    title: 'Imagen directa' },
      video:     { platform: 'video',     icon: 'fa-solid fa-film',         color: '#94A3B8', badge: 'VIDEO',     title: 'Video directo' },
      audio:     { platform: 'audio',     icon: 'fa-solid fa-music',        color: '#94A3B8', badge: 'AUDIO',     title: 'Audio directo' },
      generic:   { platform: 'generic',   icon: 'fa-solid fa-link',         color: '#94A3B8', badge: 'ENLACE',    title: 'Contenido detectado' },
    };
    return map[platform];
  }
}
