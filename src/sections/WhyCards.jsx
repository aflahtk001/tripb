import { useEffect, useRef, useState } from 'react';
import { getPhoto } from '../data/site';
import { Eyebrow, Pill, SplitLines } from '../components/Primitives';

export default function WhyCards({
  id = 'why',
  kicker = 'Why choose us',
  title = 'Why plan with\nTrip B Varkala?',
  lead = 'Everything from stays to backwater paddles sorted in one direct chat — no forms, no guesswork.',
  button = 'Plan Your Trip',
  items,
  photos,
  href,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInteractive, setIsInteractive] = useState(false);
  const listRef = useRef(null);
  const btnRefs = useRef([]);
  const pausedRef = useRef(false);
  const inViewRef = useRef(true);
  const timerRef = useRef(null);
  const activeRef = useRef(0);

  useEffect(() => {
    activeRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const listEl = listRef.current;
    if (!listEl) return;

    setIsInteractive(true);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const narrowViewport = matchMedia('(max-width: 640px)');

    const stopAuto = () => {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    };

    const scheduleAuto = () => {
      stopAuto();
      if (reduced || pausedRef.current || !inViewRef.current || document.hidden || items.length < 2) return;
      timerRef.current = setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % items.length);
        scheduleAuto();
      }, 2000);
    };

    const onEnter = (e) => {
      if (e.pointerType === 'mouse') {
        pausedRef.current = true;
        stopAuto();
      }
    };
    const onLeave = (e) => {
      if (e.pointerType === 'mouse') {
        pausedRef.current = false;
        scheduleAuto();
      }
    };
    const onFocusIn = () => {
      pausedRef.current = true;
      stopAuto();
    };
    const onFocusOut = (e) => {
      if (!listEl.contains(e.relatedTarget)) {
        pausedRef.current = false;
        scheduleAuto();
      }
    };
    const onVis = () => {
      if (document.hidden) stopAuto();
      else scheduleAuto();
    };

    listEl.addEventListener('pointerenter', onEnter);
    listEl.addEventListener('pointerleave', onLeave);
    listEl.addEventListener('focusin', onFocusIn);
    listEl.addEventListener('focusout', onFocusOut);
    document.addEventListener('visibilitychange', onVis);

    let io = null;
    if ('IntersectionObserver' in window) {
      inViewRef.current = false;
      io = new IntersectionObserver(
        (entries) => {
          inViewRef.current = entries[0].isIntersecting;
          if (inViewRef.current) scheduleAuto();
          else stopAuto();
        },
        { rootMargin: '-68px 0px 0px 0px', threshold: 0.45 }
      );
      io.observe(listEl);
    } else {
      inViewRef.current = true;
      scheduleAuto();
    }

    listEl._scheduleAuto = scheduleAuto;
    listEl._isNarrow = () => narrowViewport.matches;

    return () => {
      stopAuto();
      io?.disconnect();
      listEl.removeEventListener('pointerenter', onEnter);
      listEl.removeEventListener('pointerleave', onLeave);
      listEl.removeEventListener('focusin', onFocusIn);
      listEl.removeEventListener('focusout', onFocusOut);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [items.length]);

  const titleId = `${id}-title`;

  return (
    <section className="wrap block why" id={id} aria-labelledby={titleId}>
      <div className="why__panel">
        <div className="why__intro">
          <div className="why__copy">
            <Eyebrow>{kicker}</Eyebrow>
            <SplitLines text={title} id={titleId} />
            {lead ? <p className="why__lead">{lead}</p> : null}
          </div>
          <div className="why__cta">
            <Pill label={button} href={href} variant="dark" icon="wa" />
          </div>
        </div>
        <ul ref={listRef} className={`why__cards${isInteractive ? ' is-interactive' : ''}`} data-why-cards>
          {items.map(([, name, text], i) => {
            const detail = `${id}-detail-${i + 1}`;
            const num = String(i + 1).padStart(2, '0');
            const itemPhoto = photos[i];
            const photoKey = typeof itemPhoto === 'string' ? itemPhoto : itemPhoto.src;
            const photoAlt = typeof itemPhoto === 'string' ? name : itemPhoto.alt || name;
            const photoPos = typeof itemPhoto === 'string' ? undefined : itemPhoto?.pos;
            const photoStyle = photoPos ? { objectPosition: photoPos } : undefined;
            const isOpen = activeIndex === i;

            let media;
            if (photoKey.startsWith('/')) {
              media = <img src={photoKey} alt={photoAlt} style={photoStyle} loading="lazy" decoding="async" />;
            } else {
              const p = getPhoto(photoKey);
              media = (
                <img
                  src={p.src}
                  srcSet={`${p.small} 960w, ${p.src} 1920w`}
                  sizes="(max-width: 640px) 100vw, 45vw"
                  alt={itemPhoto?.alt || p.alt || name}
                  style={photoStyle}
                  loading="lazy"
                  decoding="async"
                />
              );
            }

            return (
              <li
                key={name}
                className={`why__card${isOpen ? ' is-active' : ''}`}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse' && !listRef.current?._isNarrow?.()) {
                    setActiveIndex(i);
                  }
                }}
              >
                {media}
                <button
                  ref={(el) => {
                    btnRefs.current[i] = el;
                  }}
                  className="why__select"
                  type="button"
                  aria-label={name}
                  aria-expanded={isOpen}
                  aria-controls={detail}
                  hidden={!isInteractive}
                  onClick={() => {
                    setActiveIndex(i);
                    listRef.current?._scheduleAuto?.();
                  }}
                  onKeyDown={(e) => {
                    const step =
                      e.key === 'ArrowRight' || e.key === 'ArrowDown'
                        ? 1
                        : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
                          ? -1
                          : 0;
                    if (!step) return;
                    e.preventDefault();
                    const nextIdx = (i + step + items.length) % items.length;
                    setActiveIndex(nextIdx);
                    btnRefs.current[nextIdx]?.focus();
                  }}
                >
                  <span className="why__tab-meta" aria-hidden="true">
                    <span className="why__tab-title">{name}</span>
                    <span className="why__tab-num">{num}</span>
                  </span>
                </button>
                <div className="why__detail" id={detail}>
                  <div className="why__detail-foot">
                    <div className="why__detail-body">
                      <h3>{name}</h3>
                      <p>{text}</p>
                    </div>
                    <div className="why__metric" aria-hidden="true">
                      <strong>{num}</strong>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
