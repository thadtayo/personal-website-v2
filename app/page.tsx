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
          I build products for startups and internal tools for scaling
          companies. The common denominator for both is growth, not tech.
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
              Workflow automation platform for Architecture, Engineering, and
              Construction firms. Hosts a build environment where firms turn
              their custom processes into automated workflows. Bootstrapped and
              profitable.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium text-zinc-900">
              Founder, Bloom Technologies
            </h3>
            <p className="mt-1 text-sm text-zinc-500">5+ years</p>
            <p className="mt-2 text-base text-zinc-600 leading-relaxed">
              Solo consulting practice. Fractional CTO work, product
              engineering, Ops and systems automation, and practical AI
              implementation for startups and mid-market companies.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium text-zinc-900">
              Fractional CTO, Trend Companies
            </h3>
            <p className="mt-2 text-base text-zinc-600 leading-relaxed">
              Technical leadership for a 100-person influencer management
              company. Building the internal tools the entire organization runs
              on.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium text-zinc-900">
              Fractional CTO, EboxSecure
            </h3>
            <p className="mt-2 text-base text-zinc-600 leading-relaxed">
              Secure package delivery platform. Integrates with all major
              carriers and Shopify stores. Built the product and shaped
              go-to-market.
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
            I ship. Strategy is only useful if it becomes working software.
          </li>
          <li>
            Founder experience. I know what it takes to build something from
            nothing with real constraints.
          </li>
          <li>
            Full-stack range. Infrastructure, product, go-to-market, operations.
            Whatever needs to get done.
          </li>
          <li>
            AI where it counts. Integrating AI into real products, not demos.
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
