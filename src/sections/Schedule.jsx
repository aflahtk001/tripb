import { Picture } from '../components/Picture';
import { Eyebrow, SplitLines } from '../components/Primitives';

export default function Schedule({
  id = 'schedule',
  kicker,
  title,
  head,
  rows,
  note,
  photo,
  alt = '',
  photoPos,
  mediaSide = 'left',
}) {
  const tableBlock = (
    <>
      <Eyebrow>{kicker}</Eyebrow>
      <SplitLines text={title} />
      <div className="table" data-fade>
        <table>
          <thead>
            <tr>
              {head.map((h) => (
                <th scope="col" key={h}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, rIdx) => (
              <tr key={rIdx}>
                {r.map((c, cIdx) => (
                  <td data-label={head[cIdx]} key={cIdx}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note ? <p className="muted small">{note}</p> : null}
    </>
  );

  if (photo) {
    const isRight = mediaSide === 'right';
    const mediaBlock = (
      <div className="schedule__media" data-fade>
        <Picture photo={photo} alt={alt} style={photoPos ? { objectPosition: photoPos } : undefined} />
      </div>
    );
    const bodyBlock = <div className="schedule__body">{tableBlock}</div>;

    return (
      <section
        className={`wrap block schedule schedule--split${isRight ? ' schedule--media-right' : ''}`}
        id={id || undefined}
      >
        <div className="schedule__grid">
          {isRight ? (
            <>
              {bodyBlock}
              {mediaBlock}
            </>
          ) : (
            <>
              {mediaBlock}
              {bodyBlock}
            </>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="wrap block" id={id || undefined}>
      {tableBlock}
    </section>
  );
}
