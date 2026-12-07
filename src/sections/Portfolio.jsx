import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { places } from '../data/site';
import Icon from '../components/Icon';
import SmartLink from '../components/SmartLink';
import { Picture } from '../components/Picture';
import { Eyebrow, SplitLines } from '../components/Primitives';

function MapSvg({ mapPlaces }) {
  const lats = places.map((p) => p.lat);
  const lons = places.map((p) => p.lon);
  const [a, b] = [Math.min(...lats), Math.max(...lats)];
  const [c, d] = [Math.min(...lons), Math.max(...lons)];
  const x = (lon) => 90 + ((lon - c) / (d - c)) * 300;
  const y = (lat) => 50 + ((b - lat) / (b - a)) * 400;
  const coast = [...places]
    .sort((p, q) => q.lat - p.lat)
    .map((p) => `${x(p.lon) - 34},${y(p.lat)}`)
    .join(' L');
  const pins = mapPlaces || places;

  return (
    <svg className="map" viewBox="0 0 520 500" role="img" aria-label="Illustrated map of places around Varkala">
      <path className="map__sea" d={`M0 0 L${x(76.66) - 34} 0 L${coast} L${x(76.758) - 20} 500 L0 500Z`} />
      <path className="map__road" d="M210 0C250 130 300 190 330 270S420 400 450 500M330 270l190-60" />
      <text className="map__label" x="26" y="440">
        Arabian Sea
      </text>
      {pins.map((p) => (
        <g key={p.name} transform={`translate(${x(p.lon)} ${y(p.lat)})`}>
          <g className="mappin" tabIndex={0}>
            <title>{p.name}</title>
            <path d="M0 0C-4-8-10-12-10-19a10 10 0 1 1 20 0C10-12 4-8 0 0Z" />
            <circle cy="-19" r="3.5" />
            <text x="14" y="-14">
              {p.name}
            </text>
          </g>
        </g>
      ))}
    </svg>
  );
}

export default function Portfolio({ id, kicker, title, tabs, cards, map = false, mapPlaces, button, href, note }) {
  const [filter, setFilter] = useState(tabs?.[0]?.[0] || 'all');
  const gridRef = useRef(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (!matchMedia('(hover: none)').matches || !('IntersectionObserver' in window)) return;

    const cardEls = [...grid.querySelectorAll('.card:not(.card--map)')];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('is-active', e.isIntersecting)),
      { rootMargin: '-45% 0px -45% 0px' }
    );
    cardEls.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [cards.length]);

  const handleFilter = (next) => {
    setFilter(next);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !gridRef.current) return;
    requestAnimationFrame(() => {
      const allCards = [...gridRef.current.querySelectorAll('.card')];
      gsap.killTweensOf(allCards);
      const visible = allCards.filter((c) => !c.hidden);
      gsap.fromTo(
        visible,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.07, ease: 'power3.out', clearProps: 'transform,opacity', onComplete: () => ScrollTrigger.refresh() }
      );
    });
  };

  return (
    <section className="sheet sheet--dark" id={id}>
      <div className="wrap">
        <div className="head">
          <div>
            {kicker ? <Eyebrow>{kicker}</Eyebrow> : null}
            <SplitLines text={title} />
          </div>
          {tabs ? (
            <div className="tabs" role="group" aria-label="Filter">
              {tabs.map(([key, label]) => (
                <button key={key} type="button" data-filter={key} aria-pressed={filter === key} onClick={() => handleFilter(key)}>
                  {label}
                </button>
              ))}
            </div>
          ) : null}
        </div>
        <div ref={gridRef} className="grid2">
          {cards.map((c) => {
            const tags = (c.tags || 'all').split(' ');
            const isHidden = !tags.includes(filter);
            return (
              <article key={c.name} className="card" data-tags={c.tags || 'all'} hidden={isHidden}>
                <Picture photo={c.photo} />
                <SmartLink className="card__go" to={c.href} aria-label={c.cta || `Open ${c.name}`}>
                  <Icon name="arrow" />
                </SmartLink>
                <h3 className="card__name">{c.name}</h3>
                <div className="card__more">
                  {c.place ? (
                    <span className="glass card__place">
                      <Icon name="pin" />
                      {c.place}
                    </span>
                  ) : null}
                  <dl>
                    {(c.facts || []).map(([k, v]) => (
                      <div className="glass" key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                  {c.cta ? (
                    <SmartLink className="glass card__cta" to={c.href}>
                      {c.cta}
                    </SmartLink>
                  ) : null}
                </div>
              </article>
            );
          })}
          {map ? (
            <div className="card card--map" data-tags="all coast water culture hidden">
              <SmartLink className="chip card__maptag" to="/contact/#location">
                Find On The Map
              </SmartLink>
              <MapSvg mapPlaces={mapPlaces} />
            </div>
          ) : null}
        </div>
        <div className="sheet__foot">
          {button ? (
            <SmartLink className="pill pill--soft pill--plain" to={href}>
              {button}
            </SmartLink>
          ) : null}
          {note ? <p className="muted">{note}</p> : null}
        </div>
      </div>
    </section>
  );
}
