import Icon from '../components/Icon';
import SmartLink from '../components/SmartLink';
import { ThumbPicture } from '../components/Picture';
import { Eyebrow, SplitLines, TitleWords, Pill } from '../components/Primitives';

export default function Pills({ id, kicker, title, description, more, rows, ghost = [], featured = false }) {
  const moreLink = more ? (
    featured ? (
      <Pill label={more[0]} href={more[1]} variant="light" icon="arrowRight" />
    ) : (
      <SmartLink className="more" to={more[1]}>
        {more[0]} →
      </SmartLink>
    )
  ) : null;

  return (
    <section className="pillsec" id={id}>
      <div className="pillsec__card">
        <div className="wrap pillsec__grid">
          <div>
            <div className="pillsec__head">
              {kicker ? <Eyebrow>{kicker}</Eyebrow> : null}
              {featured ? <TitleWords text={title} /> : <SplitLines text={title} />}
            </div>
            {description ? <p className="pillsec__description">{description}</p> : null}
            {moreLink}
          </div>
          <div className="rows">
            {rows.map((r) => {
              const href = r.href || (more ? more[1] : '#');
              return (
                <SmartLink className="row" to={href} key={r.name}>
                  <ThumbPicture photo={r.photo} alt={r.alt || ''} />
                  <span className="row__body">
                    <span className="row__name">{r.name}</span>
                    {r.tag ? <span className="row__tag">{r.tag}</span> : null}
                  </span>
                  <span className="row__go" aria-hidden="true">
                    <Icon name="arrow" />
                  </span>
                </SmartLink>
              );
            })}
          </div>
        </div>
        <div className="ghost" aria-hidden="true">
          <div className="band__track">
            {ghost.map((g, i) => (
              <span key={`a-${i}`}>{g}</span>
            ))}
            {ghost.map((g, i) => (
              <span key={`b-${i}`}>{g}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
