import { profile } from '@/content/profile';
import { About } from '@/components/about/about';
import { Beyond } from '@/components/beyond/beyond';
import { Contact } from '@/components/contact/contact';
import { Expertise } from '@/components/expertise/expertise';
import { Hero } from '@/components/hero/hero';
import { Journey } from '@/components/journey/journey';
import { NotesPreview } from '@/components/notes/notes-preview';
import { SiteBar } from '@/components/shell/site-bar';
import { IndyLawShowcase } from '@/components/work/indylaw-showcase';
import { OtherWork } from '@/components/work/other-work';
import { sectionLinks } from '@/content/home';

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.fullName,
  alternateName: profile.name,
  jobTitle: 'AI Engineering Leader and Technical Founder',
  email: `mailto:${profile.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Mumbai', addressCountry: 'IN' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'The Australian National University' },
  sameAs: [profile.linkedin, profile.github].filter(Boolean),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <a className="skip" href="#content">
        Skip to content
      </a>
      <SiteBar links={sectionLinks} />
      <main id="content" tabIndex={-1}>
        <Hero />
        <About />
        <IndyLawShowcase />
        <OtherWork />
        <Journey />
        <Expertise />
        <NotesPreview />
        <Beyond />
      </main>
      <Contact />
    </>
  );
}
