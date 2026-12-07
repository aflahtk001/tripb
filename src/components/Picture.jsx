import { getPhoto } from '../data/site';

export function Picture({ photo, className = '', eager = false, alt = '', style }) {
  if (photo.startsWith('/')) {
    return (
      <img
        className={className || undefined}
        src={photo}
        alt={alt}
        style={style}
        fetchPriority={eager ? 'high' : undefined}
        loading={eager ? undefined : 'lazy'}
        decoding="async"
      />
    );
  }
  const p = getPhoto(photo);
  return (
    <img
      className={className}
      src={p.src}
      srcSet={`${p.small} 960w, ${p.src} 1920w`}
      sizes="(max-width: 760px) 100vw, 60vw"
      alt={alt || p.alt}
      style={style}
      fetchPriority={eager ? 'high' : undefined}
      loading={eager ? undefined : 'lazy'}
      decoding="async"
    />
  );
}

export function ThumbPicture({ photo, className = '', alt = '' }) {
  if (photo.startsWith('/')) {
    return (
      <img
        className={className || undefined}
        src={photo}
        alt={alt}
        loading="lazy"
        decoding="async"
      />
    );
  }
  const p = getPhoto(photo);
  const thumbSrc = p.small.replace('/960px-', '/250px-');
  return (
    <img
      className={className || undefined}
      src={thumbSrc}
      alt={alt || p.alt}
      loading="lazy"
      decoding="async"
    />
  );
}
