import { Picture } from '../components/Picture';
import { Eyebrow, SplitWords, TitleWords } from '../components/Primitives';

export default function Intro({ kicker, title, text, photo, alt = '', id = '' }) {
  if (photo) {
    return (
      <section className="intro intro--split wrap" id={id || undefined}>
        <div className="intro__panel">
          <div className="intro__grid">
            <div className="intro__copy">
              {kicker ? <Eyebrow>{kicker}</Eyebrow> : null}
              <TitleWords text={title} className="title intro__title" />
              {text ? (
                <p className="muted intro__text" data-fade>
                  {text}
                </p>
              ) : null}
            </div>
            <figure className="intro__figure" data-fade>
              <div className="intro__media">
                <Picture photo={photo} alt={alt} />
              </div>
            </figure>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="intro wrap" id={id || undefined}>
      <div className="intro__card">
        <Eyebrow>{kicker}</Eyebrow>
        <SplitWords text={title} />
        <p className="muted intro__small" data-fade>
          {text}
        </p>
      </div>
    </section>
  );
}
