import { ContactoHero } from './sections/ContactoHero/ContactoHero';
import { ContactStrip } from './sections/ContactStrip/ContactStrip';
import { ContactForm } from './sections/ContactForm/ContactForm';
import { Location } from './sections/Location/Location';
import { CtaBanner } from './sections/CtaBanner/CtaBanner';

export const ContactoPage = () => {
  return (
    <>
      <ContactoHero />
      <ContactStrip />
      <ContactForm />
      <Location />
      <CtaBanner />
    </>
  );
};
