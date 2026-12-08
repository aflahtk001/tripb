import { services, waLink } from '../data/site';
import { servicePagesData } from '../data/pages';
import usePageMeta from '../hooks/usePageMeta';
import Layout from '../components/Layout';
import Hero from '../sections/Hero';
import Intro from '../sections/Intro';
import Portfolio from '../sections/Portfolio';
import RoomShowcase from '../sections/RoomShowcase';
import Packages from '../sections/Packages';
import Features from '../sections/Features';
import Pills from '../sections/Pills';
import Gallery from '../sections/Gallery';
import Testimonials from '../sections/Testimonials';
import Columns from '../sections/Columns';
import People from '../sections/People';
import TeacherIntro from '../sections/TeacherIntro';
import WhyCards from '../sections/WhyCards';
import Circles from '../sections/Circles';
import Schedule from '../sections/Schedule';
import TravelSchedule from '../sections/TravelSchedule';
import Expand from '../sections/Expand';
import Faq from '../sections/Faq';
import Cta from '../sections/Cta';

const SECTION_COMPONENTS = {
  intro: Intro,
  portfolio: Portfolio,
  roomShowcase: RoomShowcase,
  packages: Packages,
  features: Features,
  pills: Pills,
  gallery: Gallery,
  testimonials: Testimonials,
  columns: Columns,
  people: People,
  teacherIntro: TeacherIntro,
  whyCards: WhyCards,
  circles: Circles,
  schedule: Schedule,
  travelSchedule: TravelSchedule,
  expand: Expand,
};

export default function ServicePage({ id }) {
  const s = services.find((x) => x.id === id);
  const o = servicePagesData[id];

  usePageMeta({
    title: o.seo,
    desc: o.desc,
    path: s.url,
  });

  return (
    // Keyed so each experience gets fresh DOM: GSAP pinning re-parents sections,
    // which crashes React if it tries to reuse them across pages.
    <Layout key={id} service={id} button={s.button}>
      <Hero
        kicker={s.name}
        title={o.h1}
        photo={o.hero}
        alt={o.heroAlt}
        facts={o.facts}
        factsPos={o.factsPos}
        button={s.button}
        href={waLink(id)}
        thumbText="All Experiences"
        thumbHref="/#experiences"
        thumb="sunset"
        chip={o.chip || 'Questions'}
        chipHref={o.chipHref || '#faq'}
        chipPos={o.chipPos}
        chipIcon={o.chipIcon}
      />
      {o.sections.map((sec, idx) => {
        const Comp = SECTION_COMPONENTS[sec.type];
        return Comp ? <Comp key={`${sec.type}-${idx}`} {...sec.props} /> : null;
      })}
      <Faq items={o.faq} />
      {o.cta ? <Cta title={o.cta} button={s.button} href={waLink(id)} photo={o.ctaPhoto} /> : null}
    </Layout>
  );
}
