import { dayPills, homePageData } from '../data/pages';
import usePageMeta from '../hooks/usePageMeta';
import Layout from '../components/Layout';
import HeroFull from '../sections/HeroFull';
import Showcase from '../sections/Showcase';
import Circles from '../sections/Circles';
import Welcome from '../sections/Welcome';
import Pills from '../sections/Pills';
import WhyCards from '../sections/WhyCards';
import Gallery from '../sections/Gallery';
import Testimonials from '../sections/Testimonials';
import Cta from '../sections/Cta';

export default function HomePage() {
  usePageMeta(homePageData);

  return (
    <Layout service={homePageData.service} button={homePageData.button}>
      <HeroFull {...homePageData.heroFull} />
      <Showcase {...homePageData.showcase} />
      <Circles {...homePageData.circles} />
      <Welcome {...homePageData.welcome} />
      <Pills {...dayPills} />
      <WhyCards {...homePageData.why} />
      <Gallery {...homePageData.gallery} />
      <Testimonials {...homePageData.testimonials} />
      <Cta {...homePageData.cta} />
    </Layout>
  );
}
