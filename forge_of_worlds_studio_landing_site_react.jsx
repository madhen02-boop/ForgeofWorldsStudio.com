export default function ForgeOfWorldsSite() {
  const palette = {
    obsidian: "#0B0C10",
    silver: "#C0C0C0",
    blue: "#3B4CCA",
    ember: "#B84A2B",
  };

  const NavLink = ({ href, children }: { href: string; children: any }) => (
    <a href={href} className="text-sm tracking-wide hover:opacity-80 transition-opacity">
      {children}
    </a>
  );

  const Section = ({ id, title, subtitle, children }: any) => (
    <section id={id} className="max-w-6xl mx-auto px-6 sm:px-8 py-16 sm:py-24">
      <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-2">{title}</h2>
      {subtitle && (
        <p className="text-slate-300/90 max-w-2xl mb-8">{subtitle}</p>
      )}
      <div className="grid gap-6">{children}</div>
    </section>
  );

  const Logo = ({ size = 56 }: { size?: number }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      role="img"
      aria-label="Forge of Worlds anvil logo"
    >
      <defs>
        <linearGradient id="silverGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E7E7E7" />
          <stop offset="55%" stopColor="#CFCFCF" />
          <stop offset="100%" stopColor="#9A9A9A" />
        </linearGradient>
        <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Orbit rings */}
      <g stroke="url(#silverGrad)" strokeWidth="12" fill="none" strokeLinecap="round" opacity="0.9">
        <path d="M120,300 a160,160 0 1 1 235,130" />
        <path d="M110,320 a175,175 0 1 1 240,140" opacity="0.55" />
      </g>

      {/* Star & sparkles */}
      <g fill="url(#silverGrad)">
        <path d="M372 116 l6 16 16 6 -16 6 -6 16 -6 -16 -16 -6 16 -6z" opacity="0.9" />
        <rect x="320" y="110" width="12" height="12" transform="rotate(45 326 116)" />
        <rect x="300" y="140" width="10" height="10" transform="rotate(45 305 145)" opacity="0.85" />
        <rect x="388" y="182" width="8" height="8" transform="rotate(45 392 186)" opacity="0.85" />
      </g>

      {/* Anvil */}
      <g filter="url(#softGlow)">
        <rect x="138" y="214" width="236" height="20" fill="url(#silverGrad)" />
        <path fill="url(#silverGrad)" d="M155 234 c 34 0 62 -20 86 -20 h83 c 10 0 18 8 18 18 v4 c 0 10 -8 18 -18 18 h-84 c -10 0 -22 8 -28 16 c -8 12 -16 32 -50 32 h-34 c -10 0 -18 -8 -18 -18 v-6 c 0 -10 8 -18 18 -18 h30 c 20 0 28 -26 -3 -26 z" />
      </g>
    </svg>
  );

  const features = [
    {
      title: "Storycraft",
      body:
        "Narrative is our blueprint. We architect mythic arcs, characters, and lore that translate into spaces and media.",
    },
    {
      title: "Experience Design",
      body:
        "From gates to queues to finales — cohesive guest journeys that feel inevitable and unforgettable.",
    },
    {
      title: "Worldbuilding",
      body:
        "Integrated visual language, economies, ecosystems, and cultures — believable worlds you can live in.",
    },
    {
      title: "Production",
      body:
        "Concept-to-installation oversight, art direction, and vendor collaboration to deliver on the promise.",
    },
  ];

  const projects = [
    {
      name: "The Starforge District",
      tag: "Immersive Land · Concept",
      blurb:
        "A nexus of guild halls, market lanes, and starship berths — a living economy wrapped in a hero’s journey.",
    },
    {
      name: "Echoes of the Aether",
      tag: "Dark Ride · Narrative System",
      blurb:
        "Riders wield light to harmonize a fractured realm; branching scenes and musical states respond live.",
    },
    {
      name: "Foundry of Legends",
      tag: "Interactive Night Spectacular",
      blurb:
        "Aerial drones, projection scrims, and pyrotechnic ‘sparks’ converge to reveal a world being forged in the sky.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#0B0C10] text-slate-200 selection:bg-[#B84A2B]/30 selection:text-white">
      {/* Nav */}
      <header className="sticky top-0 z-50 backdrop-blur bg-black/30 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo size={36} />
            <div className="leading-tight">
              <div className="text-white font-semibold tracking-wide">FORGE OF WORLDS</div>
              <div className="text-xs text-slate-300/80 tracking-[.3em]">STUDIO</div>
            </div>
          </div>
          <nav className="hidden sm:flex gap-6 text-slate-300">
            <NavLink href="#about">About</NavLink>
            <NavLink href="#projects">Projects</NavLink>
            <NavLink href="#services">Services</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </nav>
          <a
            href="#contact"
            className="ml-4 rounded-2xl px-4 py-2 text-sm font-medium bg-[#B84A2B] text-white hover:opacity-90 shadow-lg shadow-[#B84A2B]/30"
          >
            Start a World
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(1200px 600px at 70% 20%, #3B4CCA44, transparent 60%), radial-gradient(900px 500px at 20% 80%, #B84A2B33, transparent 60%)",
          }}
        />
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-24 sm:py-32 relative">
          <div className="grid sm:grid-cols-[auto,1fr] gap-10 items-center">
            <div className="grid place-items-center">
              <Logo size={120} />
            </div>
            <div>
              <h1 className="text-4xl sm:text-6xl font-semibold text-white leading-[1.1]">
                Where <span className="text-[#C0C0C0]">Worlds</span> Are <span className="text-[#C0C0C0]">Forged</span>
              </h1>
              <p className="mt-4 text-lg text-slate-300 max-w-2xl">
                A cinematic, story-first studio crafting immersive experiences across theme parks, films, games, and books.
              </p>
              <div className="mt-8 flex gap-3">
                <a href="#projects" className="rounded-2xl px-5 py-3 bg-white/10 text-white hover:bg-white/15">
                  Explore Projects
                </a>
                <a href="#services" className="rounded-2xl px-5 py-3 border border-white/20 text-slate-200 hover:bg-white/5">
                  What We Do
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <Section
        id="about"
        title="The Story Behind the Forge"
        subtitle="We don’t just design attractions — we build living worlds where guests become protagonists."
      >
        <p className="text-slate-300">
          Our process fuses <span className="text-white">storycraft</span> with <span className="text-white">experience design</span>.
          We blueprint lore, cultures, and economies; shape spatial narratives; and deliver installations that
          honor every beat of the guest journey. The result is mythic immersion with cinematic clarity.
        </p>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Worlds We’ve Built" subtitle="Select concept work and in‑progress initiatives.">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div
              key={p.name}
              className="group rounded-2xl p-5 bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-colors shadow-xl"
            >
              <div className="flex items-center gap-2 text-xs tracking-wide text-[#C0C0C0] mb-2">
                <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: palette.ember }} />
                {p.tag}
              </div>
              <h3 className="text-xl text-white font-semibold mb-1">{p.name}</h3>
              <p className="text-slate-300 text-sm">{p.blurb}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Services */}
      <Section id="services" title="What We Do" subtitle="End‑to‑end worldbuilding across media and place.">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl p-5 bg-white/5 border border-white/10">
              <h4 className="text-white font-semibold mb-2">{f.title}</h4>
              <p className="text-slate-300 text-sm">{f.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Begin Your World" subtitle="Tell us the story you want people to live.">
        <form
          className="grid gap-4 max-w-2xl"
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget as HTMLFormElement);
            const subject = encodeURIComponent("Forge of Worlds — New Project Inquiry");
            const body = encodeURIComponent(
              `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nProject Type: ${data.get("type")}\nMessage: ${data.get("message")}`
            );
            window.location.href = `mailto:hello@forgeofworlds.example?subject=${subject}&body=${body}`;
          }}
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <input name="name" placeholder="Your name" required className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-[#3B4CCA]" />
            <input name="email" type="email" placeholder="Email" required className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-[#3B4CCA]" />
          </div>
          <input name="type" placeholder="Project type (park, film, game, book, etc.)" className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-[#3B4CCA]" />
          <textarea name="message" placeholder="Tell us about your world…" rows={5} className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:border-[#3B4CCA]" />
          <button className="justify-self-start rounded-2xl px-5 py-3 bg-[#B84A2B] text-white hover:opacity-90 shadow-lg shadow-[#B84A2B]/30">
            Send Inquiry
          </button>
          <p className="text-xs text-slate-400">This demo form opens your email client. For a real submission endpoint, we can wire it to Formspree, Resend, or a serverless API.</p>
        </form>
      </Section>

      <footer className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-10 text-sm flex flex-col sm:flex-row gap-3 items-center justify-between text-slate-400">
          <div className="flex items-center gap-2">
            <Logo size={20} /> <span>© {new Date().getFullYear()} Forge of Worlds Studio</span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">Instagram</a>
            <a href="#" className="hover:text-white">Vimeo</a>
            <a href="#" className="hover:text-white">LinkedIn</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
