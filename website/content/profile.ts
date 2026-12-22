import { resolveSiteUrl } from '../lib/content/release';

/** Public identity and links. An entry left undefined is not rendered anywhere. */
export const profile: {
  name: string;
  fullName: string;
  location: string;
  role: string;
  email: string;
  linkedin: string;
  booking?: string;
  github?: string;
  resume?: string;
  seo: { title: string; description: string };
} = {
  name: 'Ankur Vazirani',
  fullName: 'Ankur Vijay Vazirani',
  location: 'Mumbai, India',
  role: 'AI Engineering Leader | Distributed Systems Architect | Technical Founder',
  email: 'ankurvazirani05@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ankur-vazirani/',
  booking: 'https://calendly.com/ankurvazirani05/30min',
  github: undefined,
  resume: undefined,
  seo: {
    title: 'Ankur Vazirani — AI Engineering Leader & Technical Founder',
    description:
      'Ankur Vazirani is an AI engineering leader and technical founder with experience building production AI systems, distributed platforms and cloud infrastructure across India and Australia.',
  },
};

/** Set at build time once the domain is known. Sitemap and canonical URLs depend on it. */
export const siteUrl = resolveSiteUrl(process.env);
