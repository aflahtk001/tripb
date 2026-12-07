import { Eyebrow, SplitLines, Pill } from '../components/Primitives';

export default function Circles({ id, kicker, title, items, center, button, href }) {
  return (
    <section className="circles" id={id} data-circles>
      <div className="circles__pin">
        <div className="circles__head">
          {kicker ? <Eyebrow>{kicker}</Eyebrow> : null}
          <SplitLines text={title} />
        </div>
        <div className="circles__stage">
          {items.map((item, idx) => (
            <div className="circle" key={idx}>
              <span>{item}</span>
            </div>
          ))}
          <b className="circles__center">{center}</b>
        </div>
        <div className="circles__cta">
          <Pill label={button} href={href} variant="ghost" />
        </div>
      </div>
    </section>
  );
}
