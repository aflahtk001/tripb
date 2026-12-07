import Icon from '../components/Icon';
import { Eyebrow, SplitLines } from '../components/Primitives';

export default function People({ id, kicker, title, roles }) {
  return (
    <section className="wrap block" id={id}>
      <Eyebrow>{kicker}</Eyebrow>
      <SplitLines text={title} />
      <div className="people">
        {roles.map((entry, idx) => {
          const [role, text, name] = Array.isArray(entry) ? entry : [entry.role, entry.text, entry.name];
          return (
            <figure data-fade key={idx}>
              <div className="people__ph">
                <Icon name="people" />
                <span>Photo coming soon</span>
              </div>
              <figcaption>
                <strong>{name || 'Name to be added'}</strong>
                <em>{role}</em>
                <p>{text}</p>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
