import { site } from '../data/site';
import Icon from '../components/Icon';
import SmartLink from '../components/SmartLink';
import { Eyebrow, SplitLines, Pill } from '../components/Primitives';

const SOCIAL_ICONS = {
  Instagram: 'instagram',
  Facebook: 'facebook',
  YouTube: 'youtube',
};

export default function LocationSection({
  id = 'location',
  kicker = 'Location',
  title = 'Find us in\nVarkala',
  note = `Drop by at Thiruvambadi Rd, Kurakkanni, or call/message ${site.phone} for exact meetup pins for surf, yoga, and kayak sessions.`,
}) {
  return (
    <section className="wrap block loc" id={id}>
      <div className="loc__grid">
        <div className="loc__panel" data-fade>
          <div>
            <Eyebrow>{kicker}</Eyebrow>
            <SplitLines text={title} />
            <p className="loc__address">
              <strong>{site.address}</strong>
              <br />
              {note}
            </p>
            <div className="loc__actions">
              <Pill label="Open in Google Maps" href={site.mapsUrl} variant="dark" icon="pin" />
              <Pill label={site.phone} href={site.phoneHref} variant="soft" icon="phone" />
            </div>
          </div>
          <div className="loc__social">
            <p className="loc__social-label">Follow our coast days</p>
            <div className="socials">
              {Object.entries(site.socials).map(([name, href]) => (
                <SmartLink className="social-btn" to={href} key={name}>
                  <Icon name={SOCIAL_ICONS[name] || 'arrow'} />
                  <span>{name}</span>
                </SmartLink>
              ))}
            </div>
          </div>
        </div>
        <div className="loc__map">
          <iframe
            className="gmap"
            title="Trip B Varkala on Google Maps"
            referrerPolicy="no-referrer-when-downgrade"
            src={site.mapsEmbedUrl}
          />
        </div>
      </div>
    </section>
  );
}
