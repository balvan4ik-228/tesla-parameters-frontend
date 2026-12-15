export const defaultTeslaImage = import.meta.env.BASE_URL + 'default.jpg';
export const defaultTeslaVideo = import.meta.env.BASE_URL + 'default.mp4';

export function teslaMediaUrl(key: string, fallback: string) {
  if (!key) return fallback;
  if (key.startsWith('mock/')) return import.meta.env.BASE_URL + key;
  return '/s3/' + key.split('/').map(encodeURIComponent).join('/');
}
