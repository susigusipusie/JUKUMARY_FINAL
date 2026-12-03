import { NosotrosHero } from './sections/NosotrosHero/NosotrosHero';
import { Story } from './sections/Story/Story';
import { Values } from './sections/Values/Values';
import { WhyUs } from './sections/WhyUs/WhyUs';
import { Testimonials } from './sections/Testimonials/Testimonials';
import { CtaBand } from './sections/CtaBand/CtaBand';

export const NosotrosPage = () => {
  return (
    <>
      <NosotrosHero />
      <Story />
      <Values />
      <WhyUs />
      <Testimonials />
      <CtaBand />
    </>
  );
};
