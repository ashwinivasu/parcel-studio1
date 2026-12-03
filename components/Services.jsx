import { services } from "@/data/content";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20">
      <Reveal>
        <h2 className="max-w-xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          Four things we do, and do properly.
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {services.map(({ title, text, icon: Icon, style }, i) => (
          <Reveal key={title} delay={i * 80}>
            <article className={`h-full rounded-3xl p-8 ${style} ${i % 2 ? "sm:rounded-tr-[4rem]" : "sm:rounded-tl-[4rem]"}`}>
              <Icon size={34} strokeWidth={1.8} />
              <h3 className="mt-10 font-display text-2xl font-bold">{title}</h3>
              <p className="mt-2 max-w-sm opacity-90">{text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
