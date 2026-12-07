import { services, site } from '../data/site';
import Icon from '../components/Icon';
import SmartLink from '../components/SmartLink';
import { Eyebrow, SplitLines } from '../components/Primitives';
import EnquiryForm from '../components/EnquiryForm';

export default function ContactFormSection({
  id = 'info',
  kicker = 'Get in touch',
  title = 'Send us a\nmessage',
  lead = '',
  experiences = services.map((s) => s.name),
}) {
  return (
    <section className="wrap block contact" id={id}>
      <div className="contact__panel">
        <div className="contact__grid">
          <div className="contact__side">
            <div className="contact__box contact__intro" data-fade>
              <Eyebrow>{kicker}</Eyebrow>
              <SplitLines text={title} />
              {lead ? <p className="contact__lead">{lead}</p> : null}
            </div>
            <ul className="contact__details" data-fade>
              <li className="contact__box contact__detail">
                <Icon name="phone" />
                <div>
                  <span>Phone &amp; WhatsApp</span>
                  <SmartLink to={site.phoneHref}>
                    <strong>{site.phone}</strong>
                  </SmartLink>
                </div>
              </li>
              <li className="contact__box contact__detail">
                <Icon name="pin" />
                <div>
                  <span>Location</span>
                  <SmartLink to={site.mapsUrl}>
                    <strong>{site.address}</strong>
                  </SmartLink>
                </div>
              </li>
            </ul>
          </div>
          <div className="contact__card" data-fade>
            <EnquiryForm prefix="c" experiences={experiences} />
          </div>
        </div>
      </div>
    </section>
  );
}
