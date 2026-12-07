import { site, waLink } from '../data/site';
import { Eyebrow, SplitLines } from '../components/Primitives';

export default function Faq({ items }) {
  return (
    <section className="faq" id="faq">
      <div className="wrap faq__grid">
        <div>
          <Eyebrow>Good to know</Eyebrow>
          <SplitLines text={'Frequently Asked\nQuestions'} />
          <p className="muted">
            Anything else? Send us a message on{' '}
            <a href={waLink()} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>{' '}
            or call <a href={site.phoneHref}>{site.phone}</a>.
          </p>
        </div>
        <div className="faq__list">
          {items.map(([q, a]) => (
            <details data-fade key={q}>
              <summary>
                {q}
                <span />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
