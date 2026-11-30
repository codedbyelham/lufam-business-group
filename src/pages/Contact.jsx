import PageHero from '../components/PageHero.jsx';
import ContactSection from '../sections/Contact.jsx';
import usePageTitle from '../usePageTitle.js';
import './Pages.css';

export default function Contact() {
  usePageTitle('Contact Us', 'Contact Lufam Business Group PLC for quotes and product information. Call 0903111414 or 0950444000.');
  return (
    <div className="contact-page">
      <PageHero
        eyebrow="Contact Us"
        title="Let’s build a stronger future, together."
        intro="Call us today or send your request. We are happy to help with quotes and product questions."
        image="/images/cta-towers.jpg"
        crumbs={[{ label: 'Contact' }]}
      />
      <ContactSection />
    </div>
  );
}
