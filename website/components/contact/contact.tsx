import { WithPlaceholders } from '@/components/ui/placeholder';
import { contact } from '@/content/home';

export function Contact() {
  return (
    <footer id="contact" className="dk gutter bg-graphite text-ivory pt-24 pb-10">
      <h2 className="font-display text-contact max-w-270 font-medium">{contact.heading}</h2>
      <dl className="mt-16 grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-x-10 gap-y-8 text-[20px]">
        {contact.channels.map((channel) => (
          <div key={channel.label} id={channel.id} className="flex scroll-mt-75 flex-col items-start gap-1.5">
            <dt>{channel.label}</dt>
            <dd>
              <WithPlaceholders text={channel.value} />
            </dd>
          </div>
        ))}
      </dl>
      <div className="border-rule-dark text-paper-dim mt-12 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t pt-[22px] text-[15px]">
        <span>{contact.fullName}</span>
        <span>{contact.location}</span>
      </div>
    </footer>
  );
}
