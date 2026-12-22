import Image from 'next/image';

import { about } from '@/content/home';

export function About() {
  return (
    <section
      id="about"
      className="gutter rise grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] items-end gap-x-20 gap-y-14 pt-19 pb-23 max-tablet:gap-y-11 max-tablet:pt-18 max-tablet:pb-20"
    >
      <Image
        src={about.portrait.src}
        alt={about.portrait.alt}
        width={1122}
        height={1402}
        sizes="(max-width: 640px) 82vw, (max-width: 900px) 74vw, 36vw"
        className="aspect-4/5 h-auto w-[74%] self-start object-cover max-tablet:w-[82%]"
      />
      <div className="flex flex-col gap-[34px]">
        <h2 className="text-statement font-serif tracking-[-0.01em] text-pretty">{about.statement}</h2>
        <div className="flex flex-col gap-4 text-[17px] leading-normal">
          {about.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div>
          {about.rows.map(([title, body]) => (
            <div
              key={title}
              className="border-rule-ivory first:border-graphite flex flex-wrap gap-x-7 gap-y-0.5 border-t py-[13px]"
            >
              <h3 className="font-display flex-[0_0_196px] text-[18px] leading-normal font-medium max-tablet:basis-full">
                {title}
              </h3>
              <p className="flex-[1_1_280px] text-[16px] leading-normal">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
