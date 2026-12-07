import Icon from '../components/Icon';
import { Picture } from '../components/Picture';
import { Eyebrow, Pill, TitleWords } from '../components/Primitives';

export default function TeacherIntro({
  id = 'practice',
  kicker = 'About',
  title,
  text,
  button,
  href,
  photo,
  alt = '',
}) {
  return (
    <section className="wrap block teacher-intro" id={id || undefined}>
      <div className="teacher-intro__panel">
        <div className="teacher-intro__grid">
          <div className="teacher-intro__copy">
            {kicker ? <Eyebrow>{kicker}</Eyebrow> : null}
            <TitleWords text={title} className="title teacher-intro__title" />
            {text ? (
              <p className="muted teacher-intro__text" data-fade>
                {text}
              </p>
            ) : null}
            {button && href ? (
              <div className="teacher-intro__actions" data-fade>
                <Pill label={button} href={href} variant="dark" />
              </div>
            ) : null}
          </div>
          <figure className="teacher-intro__figure" data-fade>
            {photo ? (
              <div className="teacher-intro__media">
                <Picture photo={photo} alt={alt} />
              </div>
            ) : (
              <div className="people__ph teacher-intro__ph">
                <Icon name="people" />
                <span>Photo coming soon</span>
              </div>
            )}
          </figure>
        </div>
      </div>
    </section>
  );
}
