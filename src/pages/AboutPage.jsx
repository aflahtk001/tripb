import { aboutPageData } from '../data/pages';
import usePageMeta from '../hooks/usePageMeta';
import Layout from '../components/Layout';
import Hero from '../sections/Hero';
import Intro from '../sections/Intro';
import Circles from '../sections/Circles';
import Expand from '../sections/Expand';
import Stats from '../sections/Stats';
import Pills from '../sections/Pills';
import WhyCards from '../sections/WhyCards';
import Gallery from '../sections/Gallery';
import Cta from '../sections/Cta';

export default function AboutPage() {
  usePageMeta(aboutPageData);

  return (
    <Layout service={aboutPageData.service} button={aboutPageData.button}>
      <Hero {...aboutPageData.hero} />
      <Intro {...aboutPageData.intro} />
      <Circles {...aboutPageData.circles} />
      <Expand {...aboutPageData.expand} />
      <Stats {...aboutPageData.stats} />
      <Pills {...aboutPageData.servicesPills} />
      <WhyCards {...aboutPageData.why} />
      <Gallery {...aboutPageData.gallery} />
      <Cta {...aboutPageData.cta} />
    </Layout>
  );
}
