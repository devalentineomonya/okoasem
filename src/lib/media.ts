/// <reference types="vite/client" />

const VIDEO_BASE = (import.meta.env.VITE_VIDEO_BASE_URL || '').replace(/\/+$/, '');

export function resolveMediaUrl(path?: string): string | undefined {
  if (!path) return undefined;
  if (/^https?:\/\//i.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return VIDEO_BASE ? `${VIDEO_BASE}${clean}` : clean;
}
