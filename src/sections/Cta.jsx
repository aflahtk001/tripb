import { Picture } from '../components/Picture';
import { Eyebrow, SplitLines, Pill } from '../components/Primitives';

export default function Cta({ kicker = '', title, button, href, photo, alt = '' }) {
  return (
    <section className="cta" id="enquire">
      <div className="cta__frame" data-fade>
        <Picture photo={photo} className="parallax" alt={alt} />
        <div className="cta__text">
          <div className="cta__head">
            {kicker ? <Eyebrow>{kicker}</Eyebrow> : null}
            <SplitLines text={title} />
          </div>
          <Pill label={button} href={href} variant="light" />
        </div>
      </div>
    </section>
  );
}
