import { navLinks, services, site, waLink } from '../data/site';
import Icon from './Icon';
import SmartLink from './SmartLink';
import { Pill } from './Primitives';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div>
          <SmartLink className="footer__logo" to="/">
            <img src="/assets/images/brand/logo-full.webp" alt="Trip B Varkala" />
          </SmartLink>
          <p className="muted">Stay, surf, ride, stretch and paddle.</p>
        </div>
        <div>
          <p className="muted">Quick Navigation</p>
          <ul>
            {navLinks.map((item) => (
              <li key={item.to}>
                <SmartLink to={item.to}>{item.label}</SmartLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="muted">Experiences</p>
          <ul>
            {services.map((s) => (
              <li key={s.id}>
                <SmartLink to={s.url}>{s.name}</SmartLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer__line">
            We are here to plan
            <br />
            your coast days.
          </p>
          <div className="footer__actions">
            <Pill label="WhatsApp contact" href={waLink()} />
            <a className="footer__phone" href={site.phoneHref}>
              <Icon name="phone" />
              <span>{site.phone}</span>
            </a>
          </div>
          <p className="footer__social">
            {Object.entries(site.socials).map(([name, url]) => (
              <SmartLink key={name} to={url}>
                {name}
              </SmartLink>
            ))}
          </p>
        </div>
        <div className="footer__map">
          <SmartLink to="/contact/#location">
            <span>{site.address}</span>
          </SmartLink>
          <span aria-hidden="true"> · </span>
          <SmartLink to={site.mapsUrl}>Google Maps</SmartLink>
        </div>
        <p className="muted footer__legal">
          © {new Date().getFullYear()} {site.name} · <SmartLink to="/credits/">Photo credits</SmartLink>
        </p>
      </div>
    </footer>
  );
}
