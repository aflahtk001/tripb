import { getPhoto } from '../data/site';
import { useLightbox } from '../components/Lightbox';
import { Picture } from '../components/Picture';
import { Eyebrow, SplitLines } from '../components/Primitives';

const mimeFor = (u) => (/\.mp4($|\?)/i.test(u) ? 'video/mp4' : 'video/webm');

export default function Gallery({ kicker = 'Gallery', title, photos, video, layout = '' }) {
  const { openLightbox } = useLightbox();

  const resolve = (item) =>
    typeof item === 'string' ? (item.startsWith('/') ? { src: item, alt: '' } : getPhoto(item)) : item;

  const first = resolve(photos[0]);
  const gridCls = layout ? `bento bento--${layout}` : 'bento';
  const items = photos.slice(video ? 1 : 0);

  return (
    <section className="wrap block" id="gallery">
      <Eyebrow>{kicker}</Eyebrow>
      <SplitLines text={title} />
      <div className={gridCls}>
        {video ? (
          <div className="bento__item bento__item--video">
            <video muted loop playsInline controls preload="none" poster={first.src}>
              <source src={video} type={mimeFor(video)} />
            </video>
          </div>
        ) : null}
        {items.map((item, idx) => {
          const p = resolve(item);
          const spanCls = p.span ? ` bento__item--${p.span}` : '';
          if (p.video) {
            return (
              <div key={idx} className={`bento__item bento__item--video${spanCls}`}>
                <video
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                  poster={p.poster || undefined}
                  aria-label={p.alt || undefined}
                >
                  <source src={p.video} type={mimeFor(p.video)} />
                </video>
              </div>
            );
          }
          const isKey = typeof item === 'string' && !item.startsWith('/');
          const alt = p.alt || '';
          const style = p.pos ? { objectPosition: p.pos } : undefined;
          return (
            <button
              key={idx}
              type="button"
              className={`bento__item${spanCls}`}
              data-zoom={p.src}
              aria-label={`Enlarge: ${alt || 'Gallery photo'}`}
              onClick={() => openLightbox(p.src, alt)}
            >
              {isKey ? <Picture photo={item} /> : <img src={p.src} alt={alt} style={style} loading="lazy" decoding="async" />}
            </button>
          );
        })}
      </div>
    </section>
  );
}
