import { BookingLink } from '@/components/contact/booking-link';
import { external } from '@/lib/content/external';
import { hero } from '@/content/home';
import { profile } from '@/content/profile';
import { HeroModel } from './hero-model';

const words = ['Ankur', 'Vazirani'];
const LETTER_DELAY_MS = 35;

/** Letters rise by CSS keyframes, so the name is in place even without JavaScript. */
function Masthead() {
  let index = 0;
  return (
    <p role="img" aria-label="Ankur Vazirani" className="masthead font-display text-masthead font-medium">
      {words.map((word) => (
        <span key={word} aria-hidden="true" className="max-tablet:block">
          {[...word].map((letter, i) => (
            <span
              key={i}
              className={`up ${word === 'Vazirani' && i === 1 ? '-ml-[0.055em]' : ''}`}
              style={{ animationDelay: `${index++ * LETTER_DELAY_MS}ms` }}
            >
              {letter}
            </span>
          ))}{' '}
        </span>
      ))}
    </p>
  );
}

/** Stacked below 1200; from there the model sits beside the statement. */
export function Hero() {
  return (
    <section id="top" className="hero gutter wide:min-h-175 relative flex flex-col pb-[26px]">
      <Masthead />
      <div
        data-hero-copy
        className="hero-copy wide:pointer-events-none wide:mt-auto relative z-2 flex max-w-155 flex-col gap-[22px] pt-6 max-tablet:pt-[18px]"
      >
        <h1 className="hero-title font-display text-hero max-tablet:text-[34px] font-medium text-balance">
          {hero.statement}
        </h1>
        <p className="max-w-120 text-[18px] leading-[1.55] max-tablet:text-[17px] max-tablet:leading-normal">
          {hero.intro}
        </p>
        <div className="pointer-events-auto flex flex-wrap items-center gap-3">
          <a className="btn btn-solid max-tablet:flex-[1_1_100%] max-tablet:justify-center" href="#work">
            Explore my work
          </a>
          {profile.resume && (
            <a className="btn max-tablet:flex-1 max-tablet:justify-center max-tablet:px-2.5" href={profile.resume}>
              View résumé
            </a>
          )}
          <a className="btn max-tablet:flex-1 max-tablet:justify-center max-tablet:px-2.5" href="#contact">
            Get in touch
          </a>
        </div>
        <div className="pointer-events-auto flex flex-wrap gap-x-7 gap-y-2 text-[15px]">
          <a className="ln" href={profile.linkedin} {...external(profile.linkedin)}>
            LinkedIn
          </a>
          {profile.github && (
            <a className="ln" href={profile.github} {...external(profile.github)}>
              GitHub
            </a>
          )}
          <a className="ln" href={`mailto:${profile.email}`}>
            Email
          </a>
          {profile.booking && (
            <BookingLink className="ln" href={profile.booking}>
              Book a call
            </BookingLink>
          )}
        </div>
      </div>
      <div
        data-hero-model
        className="wide:absolute wide:top-16 wide:right-0 wide:z-1 wide:w-[54%] max-tablet:-mx-5 max-tablet:mt-2"
      >
        <HeroModel className="max-tablet:h-110 h-170 w-full" />
      </div>
    </section>
  );
}
