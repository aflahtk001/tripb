import Icon from '../components/Icon';
import { Eyebrow, SplitLines } from '../components/Primitives';

export default function Testimonials({ kicker = 'Guest reviews', title = 'Traveller stories', note = '', items }) {
  return (
    <section className="wrap block" id="reviews">
      <div className="head head--end reviews__head">
        <div>
          <Eyebrow>{kicker}</Eyebrow>
          <SplitLines text={title} />
        </div>
        {note ? <p className="muted reviews__note">{note}</p> : null}
      </div>
      <div className="quotes">
        {items.map((item, idx) => {
          const q = Array.isArray(item) ? { text: item[0], who: item[1] } : item;
          return (
            <article className="review" key={idx}>
              <span className="review__mark" aria-hidden="true">
                <Icon name="quote" />
              </span>
              <blockquote className="review__quote">
                <p>“{q.text}”</p>
              </blockquote>
              <footer className="review__foot">
                <span className="review__author">{q.who}</span>
              </footer>
            </article>
          );
        })}
      </div>
    </section>
  );
}
