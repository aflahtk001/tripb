import { Picture } from '../components/Picture';
import { Eyebrow, SplitLines, Pill } from '../components/Primitives';

export default function Welcome({ id, text, photo, alt = '' }) {
  return (
    <section className="welcome wrap block" id={id}>
      <div className="welcome__grid">
        <div className="welcome__media">
          <Picture photo={photo} alt={alt} />
        </div>
        <div className="welcome__body">
          <Eyebrow>Trip B Varkala</Eyebrow>
          <SplitLines text={'Your local team\nin Varkala.'} />
          <p className="muted welcome__intro">{text}</p>
          <div className="welcome__actions">
            <Pill label="Get to know us" href="/about/" variant="dark" icon="arrow" />
          </div>
        </div>
      </div>
    </section>
  );
}
