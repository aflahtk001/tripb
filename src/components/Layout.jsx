import { waLink } from '../data/site';
import Icon from './Icon';
import SmartLink from './SmartLink';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ service = 'general', button = 'Plan Your Trip', children }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
      <SmartLink className="float" to={waLink()} aria-label="General enquiry on WhatsApp">
        <Icon name="wa" />
        <span>General enquiry</span>
      </SmartLink>
      <SmartLink className="sticky" to={waLink(service)} aria-label={button}>
        <Icon name="wa" />
        <span>{button}</span>
      </SmartLink>
    </>
  );
}
