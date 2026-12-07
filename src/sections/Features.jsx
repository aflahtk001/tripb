import { useId } from 'react';
import Icon from '../components/Icon';
import { Eyebrow, SplitLines, Pill } from '../components/Primitives';

function TopScene({ idSuffix, corner = 'surf' }) {
  const clipId = `feat-top-clip-${idSuffix}`;
  const isBike = corner === 'bike';
  const isKayak = corner === 'kayak';

  return (
    <div className="features__scene" aria-hidden="true">
      <svg className="features__scene-bg" viewBox="0 0 320 64" preserveAspectRatio="none" fill="none">
        <defs>
          <clipPath id={clipId}>
            <rect x="0" y="0" width="320" height="64" />
          </clipPath>
        </defs>
        {isBike ? (
          <g>
            <path className="features__wave-base" d="M0 36Q80 31 160 36T320 36V64H0Z" />
            <path className="features__road-lane" d="M0 41Q80 36 160 41T320 41V64H0Z" />
            <path className="features__road-dash" d="M0 48Q80 43 160 48T320 48" />
            <path className="features__scene-cap" d="M0 55Q80 50 160 55T320 55V64H0Z" />
          </g>
        ) : (
          <g clipPath={`url(#${clipId})`}>
            <g className={isKayak ? 'features__wave-back features__wave-back--calm' : 'features__wave-back'}>
              <path
                d={
                  isKayak
                    ? 'M0 38Q40 34 80 38T160 38T240 38T320 38T400 38T480 38V64H0Z'
                    : 'M0 36Q40 29 80 36T160 36T240 36T320 36T400 36T480 36V64H0Z'
                }
              />
            </g>
            <g className={isKayak ? 'features__wave-front features__wave-front--calm' : 'features__wave-front'}>
              <path
                d={
                  isKayak
                    ? 'M0 46Q40 42 80 46T160 46T240 46T320 46T400 46T480 46V64H0Z'
                    : 'M0 44Q40 37 80 44T160 44T240 44T320 44T400 44T480 44V64H0Z'
                }
              />
              <path
                className="features__wave-crest"
                d={
                  isKayak
                    ? 'M0 46Q40 42 80 46T160 46T240 46T320 46T400 46T480 46'
                    : 'M0 44Q40 37 80 44T160 44T240 44T320 44T400 44T480 44'
                }
              />
            </g>
            <path className="features__scene-cap" d="M0 55Q40 50 80 55T160 55T240 55T320 55V64H0Z" />
          </g>
        )}
      </svg>

      {isBike ? (
        <svg className="features__actor" viewBox="0 0 44 34" fill="none">
          <g className="features__bike">
            <path className="features__spray" d="M1 13 H6 M0 17 H4.5" />
            <g className="features__wheel" transform="translate(9.5 23)">
              <circle className="features__wheel-rim" cx="0" cy="0" r="4.8" />
              <path className="features__wheel-spoke" d="M-3.5 0 H3.5 M0 -3.5 V3.5" />
              <circle className="features__rider" cx="0" cy="0" r="1.2" />
            </g>
            <g className="features__wheel" transform="translate(32.5 23)">
              <circle className="features__wheel-rim" cx="0" cy="0" r="4.8" />
              <path className="features__wheel-spoke" d="M-3.5 0 H3.5 M0 -3.5 V3.5" />
              <circle className="features__rider" cx="0" cy="0" r="1.2" />
            </g>
            <path className="features__rider" d="M9.5 23 L17.5 22.5 L23.5 18 L15 16.5 Z" />
            <path className="features__rider" d="M11.5 15.5 Q16 16.5 20.5 14 Q24 12 27 14 L24 17.5 L13 17 Z" />
            <path className="features__rider-limb" d="M32.5 23 L26.5 11.5 L24.5 11" />
            <circle className="features__rider" cx="29.5" cy="14" r="1.5" />
            <circle className="features__rider" cx="21.5" cy="6.2" r="3.1" />
            <path className="features__visor" d="M22.2 5.2 L24.4 5.5" />
            <path className="features__rider" d="M15.5 15.5 L19 9.2 L22.2 10 L18.8 16 Z" />
            <path className="features__rider-limb" d="M20.5 10.2 L25.2 11.5 M16.2 15.5 L20.5 18.2 L19.5 22.4" />
          </g>
        </svg>
      ) : isKayak ? (
        <svg className="features__actor" viewBox="0 0 44 34" fill="none">
          <g className="features__kayak">
            <path className="features__spray" d="M1 25.5 Q4 24 7 25.5 M33 28.5 Q36 27.5 39 28.5" />
            <path className="features__board" d="M3 23.5 Q22 20 41 22.5 Q35 28 22 28 Q9 28 3 23.5 Z" />
            <circle className="features__rider" cx="22.5" cy="9.8" r="2.7" />
            <path className="features__rider" d="M18 22 L19.5 14 Q22 13 24.5 14.5 L24 22 Z" />
            <path className="features__rider-limb" d="M19.8 15 L17.5 17.5 M24 15.2 L26.5 16.5" />
            <g className="features__paddle">
              <path className="features__paddle-shaft" d="M11 10.5 L32 25.5" />
              <path className="features__rider" d="M9 8.5 Q11.5 9.2 12.5 11.5 Q9.8 11.5 9 8.5 Z" />
              <path className="features__rider" d="M30.5 24 Q33.5 24.8 34.5 27.2 Q31.8 27 30.5 24 Z" />
            </g>
          </g>
        </svg>
      ) : (
        <svg className="features__actor" viewBox="0 0 44 34" fill="none">
          <g className="features__surfer">
            <path className="features__spray" d="M2 29 Q5 26 8 28 M0 32 Q4 30 7 31" />
            <path className="features__board" d="M5 30 Q20 25 37 27 Q22 31.5 5 30 Z" />
            <circle className="features__rider" cx="23.5" cy="8.2" r="2.7" />
            <path className="features__rider" d="M18.5 19 L21.8 11.4 L24.8 12.4 L22 20 Z" />
            <path className="features__rider-limb" d="M21.8 12.4 Q15.5 10.8 10.5 13.4 M24.2 12.4 Q29.5 10.4 34 12 M19 19 L15.4 23 L14.8 27.4 M21.6 19.4 L24.6 22.4 L24.2 26.8" />
          </g>
        </svg>
      )}
    </div>
  );
}

export default function Features({ id = '', kicker, title, button, href, items, variant = 'list', corner = 'surf' }) {
  const isCards = variant === 'cards';
  const uid = useId().replace(/:/g, '');

  return (
    <section className="wrap block" id={id || undefined}>
      <div className="head head--end">
        <div>
          <Eyebrow>{kicker}</Eyebrow>
          <SplitLines text={title} />
        </div>
        {button ? <Pill label={button} href={href} /> : null}
      </div>
      <ul className={isCards ? 'features features--cards' : 'features'}>
        {items.map(([ic, name, text], i) =>
          isCards ? (
            <li key={name} className="features__card">
              <TopScene idSuffix={`${uid}-${i}`} corner={corner} />
              <div className="features__card-inner">
                <div className="features__card-body">
                  <span className="features__ico">
                    <Icon name={ic} />
                  </span>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </div>
              </div>
            </li>
          ) : (
            <li key={name}>
              <Icon name={ic} />
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          )
        )}
      </ul>
    </section>
  );
}
