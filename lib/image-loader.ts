export interface ImageLoaderProps {
  src: string;
  width: number;
  quality?: number;
}

export default function cloudflareImageLoader({
  src,
  width,
  quality,
}: ImageLoaderProps): string {
  if (src.startsWith('http://') || src.startsWith('https://')) {
    const sep = src.includes('?') ? '&' : '?';
    return `${src}${sep}w=${width}&q=${quality ?? 75}`;
  }
  return src;
}
