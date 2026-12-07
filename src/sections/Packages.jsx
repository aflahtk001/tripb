import { waLink } from '../data/site';
import { Picture } from '../components/Picture';
import { Eyebrow, SplitLines, Pill } from '../components/Primitives';

export default function Packages({ id, kicker, title, service, items, note }) {
  return (
    <section className="wrap block" id={id}>
      <Eyebrow>{kicker}</Eyebrow>
      <SplitLines text={title} />
      <div className="packs">
        {items.map((p) => (
          <article className="pack" key={p.name}>
            <div className="pack__img">
              <Picture photo={p.photo} alt={p.alt} style={p.pos ? { objectPosition: p.pos } : undefined} />
              {p.sample !== false ? <span className="chip">{p.badge || 'Sample'}</span> : null}
            </div>
            <h3>{p.name}</h3>
            <ul>
              {p.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <Pill label="Enquire About Package" href={waLink(service, p.name)} />
          </article>
        ))}
      </div>
      <p className="muted small">{note || 'Enquire on WhatsApp for availability and details.'}</p>
    </section>
  );
}
