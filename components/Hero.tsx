import { profile } from "@/data/profile";
import { inProgress } from "@/data/projects";

export function Hero() {
  const facts = [
    { label: "Currently", value: `Research: ${inProgress.title}` },
    {
      label: "Internships",
      value:
        "Selaras Group (IT Assistant, remote) · PT Suvarna Media Informatika (Data Analyst & ML)",
    },
    { label: "Education", value: "Informatics, Telkom University" },
    { label: "Location", value: profile.location },
  ];

  const links = [
    { label: "CV (PDF)", href: profile.cvUrl },
    { label: "Email", href: `mailto:${profile.email}` },
    { label: "GitHub", href: profile.github },
    { label: "LinkedIn", href: profile.linkedin },
  ];

  return (
    <section id="top" className="mx-auto w-full max-w-5xl px-6 pb-16 pt-14 sm:pb-20 sm:pt-20">
      <h1 className="text-4xl font-semibold tracking-tight text-fg sm:text-5xl">{profile.name}</h1>
      <p className="mt-3 text-lg text-fg-dim sm:text-xl">{profile.roles.join(" · ")}</p>

      <p className="mt-8 max-w-2xl text-base leading-relaxed text-fg-dim">{profile.bio}</p>

      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {links.map((l) => {
          const external = l.href.startsWith("http");
          return (
            <li key={l.label}>
              <a
                href={l.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                className="link font-medium text-fg"
              >
                {l.label}
              </a>
            </li>
          );
        })}
      </ul>

      <dl className="mt-12 grid max-w-3xl gap-x-8 gap-y-2 border-t border-line pt-6 text-sm sm:grid-cols-[8rem_1fr]">
        {facts.map((f) => (
          <div key={f.label} className="contents">
            <dt className="text-fg-faint">{f.label}</dt>
            <dd className="mb-2 text-fg sm:mb-0">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
