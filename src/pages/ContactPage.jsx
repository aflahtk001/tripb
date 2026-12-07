import { useState } from 'react';
import { contactPageData } from '../data/pages';
import usePageMeta from '../hooks/usePageMeta';
import Layout from '../components/Layout';
import EnquiryModal from '../components/EnquiryModal';
import Hero from '../sections/Hero';
import ContactFormSection from '../sections/ContactFormSection';
import Showcase from '../sections/Showcase';
import Cta from '../sections/Cta';
import LocationSection from '../sections/LocationSection';

export default function ContactPage() {
  usePageMeta(contactPageData);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedExp, setSelectedExp] = useState('');

  const handleEnquire = (expName) => {
    setSelectedExp(expName);
    setModalOpen(true);
  };

  return (
    <Layout service={contactPageData.service} button={contactPageData.button}>
      <Hero {...contactPageData.hero} />
      <ContactFormSection {...contactPageData.contactForm} />
      <Showcase {...contactPageData.showcase} onEnquire={handleEnquire} />
      <Cta {...contactPageData.cta} />
      <LocationSection />
      <EnquiryModal open={modalOpen} experience={selectedExp} onClose={() => setModalOpen(false)} />
    </Layout>
  );
}
