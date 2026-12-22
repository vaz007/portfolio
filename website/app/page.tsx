import { HeroModel } from '@/components/hero/hero-model';

/** Placeholder that proves the foundation works. Replace with the sections in docs/02-component-specs.md. */
export default function Page() {
  return (
    <main>
      <section className="gutter relative">
        <HeroModel className="h-[680px] w-full" />
      </section>
    </main>
  );
}
