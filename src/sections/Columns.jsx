import SmartLink from '../components/SmartLink';
import { Picture } from '../components/Picture';
import { Eyebrow, SplitLines, Pill } from '../components/Primitives';

export default function Columns({ id = '', kicker, title, tiles, endText, button, href }) {
  const ordered = tiles.map((t, i) => ({ ...t, order: i + 1 }));
  const cols = [[], [], [], [], []];
  ordered.forEach((t, i) => cols[i % 5].push(t));
  const speeds = [70, -50, 40, -60, 60];

  const rows = [];
  const base = Math.floor(ordered.length / 3);
  const extra = ordered.length % 3;
  let offset = 0;
  for (let r = 0; r < 3; r++) {
    const count = base + (r < extra ? 1 : 0);
    if (count > 0) rows.push(ordered.slice(offset, offset + count));
    offset += count;
  }

  return (
    <section className="wrap block cols" id={id || undefined}>
      {kicker ? <Eyebrow>{kicker}</Eyebrow> : null}
      <SplitLines text={title} />
      <div className="cols__grid">
        {cols.map((col, i) => (
          <div className="cols__col" data-speed={speeds[i]} key={i}>
            {col.map((t) => (
              <SmartLink className="tile" style={{ order: t.order }} to={t.href} key={t.order}>
                <Picture photo={t.photo} alt={t.alt || ''} />
                <strong>{t.name}</strong>
              </SmartLink>
            ))}
          </div>
        ))}
      </div>
      <div className="cols__marquee">
        {rows.map((row, rowIdx) => {
          const repeatCount = Math.max(2, Math.ceil(6 / row.length));
          const isRtl = rowIdx % 2 === 1;
          const renderTile = (t, copyIdx, isCloneSet) => {
            const isClone = isCloneSet || copyIdx > 0;
            return (
              <SmartLink
                className="tile"
                to={t.href}
                key={`${isCloneSet ? 'b' : 'a'}-${copyIdx}-${t.order}`}
                tabIndex={isClone ? -1 : undefined}
                aria-hidden={isClone ? 'true' : undefined}
              >
                <Picture photo={t.photo} alt={t.alt || ''} />
                <strong>{t.name}</strong>
              </SmartLink>
            );
          };

          const renderSet = (isCloneSet) => (
            <div className="cols__track-set" aria-hidden={isCloneSet ? 'true' : undefined}>
              {Array.from({ length: repeatCount }, (_, copyIdx) =>
                row.map((t) => renderTile(t, copyIdx, isCloneSet))
              )}
            </div>
          );

          return (
            <div
              className={`cols__row ${isRtl ? 'cols__row--rtl' : 'cols__row--ltr'}`}
              key={rowIdx}
            >
              <div className="cols__track">
                {renderSet(false)}
                {renderSet(true)}
              </div>
            </div>
          );
        })}
      </div>
      <div className="cols__end">
        <img className="brand-mark" src="/assets/images/brand/logo-mark.webp" alt="" aria-hidden="true" />
        <p>{endText}</p>
        <Pill label={button} href={href} />
      </div>
    </section>
  );
}
