import { Hero } from './sections/Hero/Hero';
import { Destinations } from './sections/Destinations/Destinations';
import { Benefits } from './sections/Benefits/Benefits';
import { Inspiration } from './sections/Inspiration/Inspiration';
import { Testimonials } from './sections/Testimonials/Testimonials';
import { CtaBand } from './sections/CtaBand/CtaBand';

export const Home = () => {
  return (
    <>
      <Hero />
      <Destinations />
      <Benefits />
      <Inspiration />
      <Testimonials />
      <CtaBand />
    </>
  );
};
