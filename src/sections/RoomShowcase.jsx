import Icon from '../components/Icon';
import { Picture } from '../components/Picture';
import { Eyebrow, SplitLines, Pill } from '../components/Primitives';

export default function RoomShowcase({
  id = 'rooms',
  kicker,
  title,
  description,
  place,
  distance,
  photo,
  alt = '',
  features = [],
  cta,
  href,
  note,
}) {
  return (
    <section className="sheet sheet--light room-sec" id={id || undefined}>
      <div className="wrap">
        <div className="room-sec__grid">
          <div className="room-sec__media" data-fade>
            <Picture photo={photo} alt={alt} />
          </div>
          <div className="room-sec__body">
            <div className="room-sec__head">
              {kicker ? <Eyebrow>{kicker}</Eyebrow> : null}
              <SplitLines text={title} />
              {(place || distance) ? (
                <div className="room-sec__meta" data-fade>
                  {place ? (
                    <span className="room-sec__tag">
                      <Icon name="pin" />
                      <span>{place}</span>
                    </span>
                  ) : null}
                  {distance ? <span className="room-sec__tag room-sec__tag--soft">{distance}</span> : null}
                </div>
              ) : null}
              {description ? (
                <p className="muted room-sec__desc" data-fade>
                  {description}
                </p>
              ) : null}
            </div>

            {features.length ? (
              <ul className="room-sec__features">
                {features.map((f) => (
                  <li className="room-sec__feat" key={f.label}>
                    <span className="room-sec__feat-ico">
                      <Icon name={f.icon} />
                    </span>
                    <div>
                      <h3>{f.label}</h3>
                      {f.detail ? <p>{f.detail}</p> : null}
                    </div>
                  </li>
                ))}
              </ul>
            ) : null}

            {(cta || note) ? (
              <div className="room-sec__foot" data-fade>
                {cta ? <Pill label={cta} href={href} variant="dark" /> : null}
                {note ? <p className="muted room-sec__note">{note}</p> : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
