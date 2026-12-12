let preconnected = false;

export function warmYouTubeOrigin(): void {
  if (preconnected || typeof document === 'undefined') return;
  preconnected = true;
  const link = document.createElement('link');
  link.rel = 'preconnect';
  link.href = 'https://www.youtube.com';
  document.head.append(link);
}
