import { Fragment } from 'react';
import Icon from '../components/Icon';
import { Picture } from '../components/Picture';

export default function Expand({ photo, alt = '', mobilePos = '', words, id = '' }) {
  const style = mobilePos ? { '--expand-pos-m': mobilePos } : undefined;
  const run = words.map((w, i) => (
    <Fragment key={i}>
      <span>{w}</span>
      <i />
    </Fragment>
  ));

  return (
    <section className="expand" id={id || undefined}>
      <div className="roundels">
        <span>
          <Icon name="sun" />
        </span>
        <span>
          <img className="brand-mark brand-mark--light" src="/assets/images/brand/logo-mark.webp" alt="" aria-hidden="true" />
        </span>
      </div>
      <div className="expand__frame" data-expand style={style}>
        <Picture photo={photo} alt={alt} />
        <div className="band" aria-hidden="true">
          <div className="band__track">
            {run}
            {run}
          </div>
        </div>
      </div>
    </section>
  );
}
