import Icon from '../components/Icon';
import SmartLink from '../components/SmartLink';
import { Picture, ThumbPicture } from '../components/Picture';
import { Eyebrow, SplitLines, Pill } from '../components/Primitives';

export default function Stats({ id = '', kicker = '', title = '', text, team, items = [], button = '', photo, alt = '', caption, href }) {
  return (
    <section className="stats wrap" id={id || undefined}>
      <div className="stats__text">
        <div className="stats__head">
          {kicker ? <Eyebrow>{kicker}</Eyebrow> : null}
          {title ? <SplitLines text={title} /> : null}
          <p className="muted stats__lead" data-fade>
            {text}
          </p>
        </div>
        {team ? (
          <SmartLink className="avatars" to={team[1]}>
            {['sand', 'cliff', 'kappil', 'sunset'].map((k) => (
              <ThumbPicture key={k} photo={k} />
            ))}
            <span>{team[0]}</span>
          </SmartLink>
        ) : null}
        {items.length ? (
          <ul>
            {items.map(([n, suffix, label], idx) => (
              <li data-fade key={idx}>
                <b>
                  <span data-count={n}>{n}</span>
                  {suffix}
                </b>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        ) : null}
        {button ? (
          <div className="stats__actions">
            <Pill label={button} href={href} />
          </div>
        ) : null}
      </div>
      <div className="arch" data-fade>
        <Picture photo={photo} className="parallax" alt={alt} />
        <SmartLink className="chip arch__top" to={href}>
          <Icon name="wa" />
          <span>Get in Touch</span>
        </SmartLink>
        <p className="arch__cap">{caption}</p>
      </div>
    </section>
  );
}
