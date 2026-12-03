export default function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-14 md:grid-cols-[1.4fr_1fr] md:pt-24">
      <div>
        <h1 className="font-display text-[clamp(2.8rem,8vw,6.2rem)] font-extrabold leading-[0.95] tracking-tight">
          Parcel Studio wraps your idea in a brand people remember.
        </h1>
        <p className="mt-6 max-w-md text-lg text-muted">
          We are a small design team in Chennai. We build identities, websites and campaigns for founders who
          would rather be noticed than polite.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#work" className="rounded-full bg-cobalt px-7 py-3.5 font-semibold text-white hover:brightness-110">
            View our work
          </a>
          <a href="#contact" className="rounded-full border border-fg/30 px-7 py-3.5 font-semibold hover:bg-panel">
            Start a project
          </a>
        </div>
      </div>

      {/* shapes drop in once on load, then stay still */}
      <div aria-hidden="true" className="relative mx-auto h-72 w-72 sm:h-96 sm:w-96">
        <div className="drop absolute bottom-0 left-0 h-48 w-48 rounded-full bg-cobalt sm:h-64 sm:w-64" style={{ "--d": "0.1s", "--r0": "-20deg" }} />
        <div className="drop absolute right-0 top-4 h-40 w-40 rounded-[2.5rem] bg-butter sm:h-56 sm:w-56" style={{ "--d": "0.3s", "--r0": "25deg", "--r1": "8deg" }} />
        <div className="drop absolute bottom-6 right-6 h-36 w-24 rounded-t-full bg-moss sm:h-48 sm:w-32" style={{ "--d": "0.5s", "--r0": "10deg", "--r1": "-6deg" }} />
      </div>
    </section>
  );
}
