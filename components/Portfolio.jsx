import Image from "next/image";
import { projects } from "@/data/content";
import Reveal from "./Reveal";

export default function Portfolio() {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20">
      <Reveal>
        <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Recent work</h2>
        <p className="mt-3 max-w-md text-muted">Six projects from the last year. Hover over one to see what we did.</p>
      </Reveal>

      <ul className="mt-12 grid auto-rows-[220px] gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[260px]">
        {projects.map((p, i) => (
          <li key={p.title} className={p.tall ? "sm:row-span-2" : ""}>
            <Reveal delay={(i % 3) * 90} className="h-full">
              <figure className="group relative h-full overflow-hidden rounded-2xl bg-panel">
                <Image
                  src={p.img}
                  alt={`${p.title} project preview`}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-5 text-white transition sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                  <p className="font-display text-lg font-bold">{p.title}</p>
                  <p className="text-sm text-white/80">{p.kind}</p>
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
