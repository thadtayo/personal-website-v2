export default function Home() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 sm:py-24">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Thad Tayo
        </h1>
        <p className="mt-2 text-base text-zinc-500 leading-relaxed">
          Fractional CTO, founder, and AI systems builder.
        </p>
        <p className="mt-4 text-base text-zinc-600 leading-relaxed">
          I help startups and growth-stage companies build technical strategy,
          ship product, and scale engineering teams. Most of my work sits at the
          intersection of product engineering, AI/ML systems, and operations.
        </p>
      </header>

      <hr className="my-12 border-zinc-100" />

      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400 font-mono">
          Work
        </h2>

        <div className="mt-8 space-y-12">
          <div>
            <h3 className="text-lg font-medium text-zinc-900">
              Co-Founder &amp; CTO, Ferris
            </h3>
            <p className="mt-2 text-base text-zinc-600 leading-relaxed">
              Building in the Architecture, Engineering, and Construction (AEC)
              space enabling firms to streamline their custom processes through
              our custom build environment for workflow automation. Fully
              bootstrapped and profitable.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium text-zinc-900">
              Founder, Bloom Technologies
            </h3>
            <p className="mt-1 text-sm text-zinc-500">5+ years</p>
            <p className="mt-2 text-base text-zinc-600 leading-relaxed">
              Solo tech consulting agency focused on building and scaling
              products for startups and mid-market companies. Offering
              fractional CTO services, AI guidance and implementation,
              operations automation, and more.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium text-zinc-900">
              Fractional CTO, Trend Companies
            </h3>
            <p className="mt-2 text-base text-zinc-600 leading-relaxed">
              Driving technology strategy and shipping high-ROI internal
              products for a high-growth, 100-person influencer management
              company.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium text-zinc-900">
              Fractional CTO, EboxSecure
            </h3>
            <p className="mt-2 text-base text-zinc-600 leading-relaxed">
              Leading technical strategy and engineering execution for a
              smart-locker logistics platform. Architecting systems for
              real-time device management, last-mile delivery orchestration, and
              partner integrations.
            </p>
          </div>
        </div>
      </section>

      <hr className="my-12 border-zinc-100" />

      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-400 font-mono">
          Differentiators
        </h2>
        <ul className="mt-4 space-y-2 text-sm text-zinc-500">
          <li>
            I ship. I do NOT believe in &quot;strategy&quot; alone. Strategy is
            only useful if it becomes working software.
          </li>
          <li>
            Founder experience. I understand the constraints startups operate
            under.
          </li>
          <li>
            Full-stack range. Comfortable from infrastructure to product design
            to choosing a CRM.
          </li>
          <li>
            AI-native builder. Integrating AI into real products, not demos.
          </li>
        </ul>
      </section>

      <hr className="my-12 border-zinc-100" />

      <footer className="text-base text-zinc-600">
        <a
          href="mailto:thad@bloomtechnologies.co"
          className="text-zinc-900 font-medium hover:underline"
        >
          thad@bloomtechnologies.co
        </a>
        <span className="mx-2 text-zinc-300">&middot;</span>
        <a
          href="https://linkedin.com/in/thad-tayo"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-900 font-medium hover:underline"
        >
          LinkedIn
        </a>
        <span className="mx-2 text-zinc-300">&middot;</span>
        <a href="/links" className="text-zinc-900 font-medium hover:underline">
          Links
        </a>
      </footer>
    </div>
  );
}
