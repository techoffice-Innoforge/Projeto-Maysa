import { useRef, useState } from 'react';
import SiteLayout from '../../components/SiteLayout';
import AboutMaysa from './AboutMaysa';
import BookHighlight from './BookHighlight';
import ContactSection from './ContactSection';
import HomeFaq from './HomeFaq';
import HomeHero from './HomeHero';
import ServicesSection from './ServicesSection';

export default function HomePage() {
  const [activeService, setActiveService] = useState('familias');
  const tabRefs = useRef({});

  function selectServiceFromHero(event) {
    const id = event.currentTarget.hash.slice('#tab-'.length);
    const tab = tabRefs.current[id];
    if (!tab) return;

    event.preventDefault();
    setActiveService(id);
    tab.focus({ preventScroll: true });
    tab.scrollIntoView({ block: 'center' });
  }

  return (
    <SiteLayout>
      <HomeHero onSelectService={selectServiceFromHero} />
      <ServicesSection
        activeService={activeService}
        onSelectService={setActiveService}
        tabRefs={tabRefs}
      />
      <BookHighlight />
      <AboutMaysa />
      <ContactSection />
      <HomeFaq />
    </SiteLayout>
  );
}
