export function safeUrl(url: string | undefined | null): string {
  if (typeof url !== 'string') return '#';
  const trimmed = url.trim();
  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith('https://') ||
    lower.startsWith('http://') ||
    lower.startsWith('mailto:') ||
    (trimmed.startsWith('/') && !trimmed.startsWith('//')) ||
    trimmed.startsWith('./') ||
    trimmed.startsWith('#')
  ) {
    return trimmed;
  }
  return '#';
}

export function isExternalUrl(url: string): boolean {
  const lower = url.trim().toLowerCase();
  return lower.startsWith('https://') || lower.startsWith('http://');
}

export function formatDisplayUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
}
