import { getPhoto } from '../data/site';
import Icon from '../components/Icon';
import SmartLink from '../components/SmartLink';
import { Picture, ThumbPicture } from '../components/Picture';
import { Eyebrow, SplitLines, Pill } from '../components/Primitives';

export default function Hero({
  kicker,
  title,
  photo,
  alt = '',
  video,
  facts = [],
  factsPos = 'top',
  button,
  href,
  thumbText,
  thumbHref,
  thumb,
  chip,
  chipHref,
  chipPos = 'bottom',
  chipIcon = true,
}) {
  const factsCls = factsPos === 'bottom' ? 'hero__facts hero__facts--bottom' : 'hero__facts';
  const chipCls = chipPos === 'top' ? 'chip hero__chip hero__chip--top' : 'chip hero__chip';

  return (
    <section className="hero">
      <div className="hero__text">
        <div className="hero__copy">
          <Eyebrow>{kicker}</Eyebrow>
          <SplitLines text={title} tag="h1" />
        </div>
        <div className="hero__actions">
          <Pill label={button} href={href} />
          <SmartLink className="thumblink" to={thumbHref}>
            <span className="thumblink__thumb">
              <ThumbPicture photo={thumb} />
            </span>
            <span className="thumblink__label">{thumbText}</span>
            <span className="thumblink__ico">
              <Icon name="arrow" />
            </span>
          </SmartLink>
        </div>
      </div>
      <div className="hero__card">
        {video ? (
          <video className="hero__media" autoPlay muted loop playsInline preload="metadata" poster={getPhoto(photo).src}>
            <source src={video} type="video/webm" />
          </video>
        ) : (
          <Picture photo={photo} className="hero__media" eager alt={alt} />
        )}
        <div className={factsCls}>
          {facts.map((f, i) => (
            <p key={i}>{f}</p>
          ))}
        </div>
        <SmartLink className={chipCls} to={chipHref}>
          <span>{chip}</span>
          {chipIcon ? <Icon name="down" /> : null}
        </SmartLink>
      </div>
    </section>
  );
}
