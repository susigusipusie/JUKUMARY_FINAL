import { useState } from 'react';
import { DestinosHero } from './sections/DestinosHero/DestinosHero';
import { CategoryStrip } from './sections/CategoryStrip/CategoryStrip';
import { DestinationsGrid } from './sections/DestinationsGrid/DestinationsGrid';
import { Benefits } from './sections/Benefits/Benefits';
import { InspirationCta } from './sections/InspirationCta/InspirationCta';
import { destinos } from './data/destinos';

export const DestinosPage = () => {
  const [activeCategory, setActiveCategory] = useState(null);

  const filteredDestinos = activeCategory
    ? destinos.filter((destination) => destination.category === activeCategory)
    : destinos;

  return (
    <>
      <DestinosHero />
      <CategoryStrip active={activeCategory} onSelect={setActiveCategory} />
      <DestinationsGrid
        destinos={filteredDestinos}
        filtered={Boolean(activeCategory)}
      />
      <Benefits />
      <InspirationCta />
    </>
  );
};
