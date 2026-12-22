import { BookingLink } from '@/components/contact/booking-link';
import { external } from '@/lib/content/external';
import { contact } from '@/content/home';
import { profile } from '@/content/profile';

const channels = [
  { label: 'Email', text: profile.email, href: `mailto:${profile.email}` },
  { label: 'LinkedIn', text: 'ankur-vazirani', href: profile.linkedin },
  ...(profile.booking ? [{ label: 'Calendar', text: 'Book a call', href: profile.booking }] : []),
  ...(profile.github ? [{ label: 'GitHub', text: 'GitHub profile', href: profile.github }] : []),
  ...(profile.resume ? [{ label: 'Résumé', text: 'Download PDF', href: profile.resume, id: 'resume' }] : []),
];

export function Contact() {
  return (
    <footer id="contact" className="dk gutter bg-graphite text-ivory pt-24 pb-10">
      <h2 className="font-display text-contact max-w-270 font-medium">{contact.heading}</h2>
      <p className="text-paper-dim mt-8 max-w-160 text-[18px]">{contact.message}</p>
      <dl className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-x-10 gap-y-8 text-[20px]">
        {channels.map((channel) => (
          <div key={channel.label} id={channel.id} className="flex scroll-mt-75 flex-col items-start gap-1.5">
            <dt>{channel.label}</dt>
            <dd className="max-w-full">
              {channel.href === profile.booking ? (
                <BookingLink className="ln" href={channel.href}>
                  {channel.text}
                </BookingLink>
              ) : (
                <a className="ln break-all" href={channel.href} {...external(channel.href)}>
                  {channel.text}
                </a>
              )}
            </dd>
          </div>
        ))}
      </dl>
      <div className="border-rule-dark text-paper-dim mt-12 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t pt-[22px] text-[15px]">
        <span>{profile.fullName}</span>
        <span>{profile.location}</span>
      </div>
    </footer>
  );
}
