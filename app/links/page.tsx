import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Links — Thad Tayo",
};

const links = [
  { label: "thadtayo.com", href: "/", external: false },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/thad-tayo",
    external: true,
  },
  {
    label: "Ferris",
    subtitle: "Startup in AEC",
    href: "https://askferris.io",
    external: true,
  },
  {
    label: "Bloom Technologies",
    subtitle: "Consulting for startups and growing teams",
    href: "https://bloomtechnologies.co",
    external: true,
  },
  {
    label: "Email",
    href: "mailto:thad@bloomtechnologies.co",
    external: false,
  },
];

export default function LinksPage() {
  return (
    <div className="flex min-h-dvh items-center justify-center px-6">
      <div className="w-full max-w-sm space-y-4">
        <h1 className="text-center text-xl font-semibold tracking-tight text-zinc-900">
          Thad Tayo
        </h1>

        <div className="space-y-3 pt-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="block w-full rounded-lg border border-zinc-200 px-4 py-3 text-center text-sm font-medium text-zinc-700 hover:bg-zinc-50"
            >
              {link.label}
              {"subtitle" in link && link.subtitle && (
                <span className="block text-xs font-normal text-zinc-400 mt-0.5">
                  {link.subtitle}
                </span>
              )}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
