import Link from "next/link";
import { notFound } from "next/navigation";
import { PhotoStrip } from "@/components/PhotoStrip";
import { SectionShell } from "@/components/SectionShell";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);

  if (!project) {
    notFound();
  }

  const [cover, ...rest] = project.images ?? [];
  const links = [
    ...(project.repo ? [{ label: "Repository", url: project.repo }] : []),
    ...(project.live ? [{ label: "Live demo", url: project.live }] : []),
    ...(project.links ?? []).filter((l) => l.url !== project.repo && l.url !== project.live),
  ];

  const sections = [
    { title: "Problem & approach", body: project.challenge },
    { title: "Impact", body: project.impact },
  ].filter((s): s is { title: string; body: string } => Boolean(s.body));

  return (
    <SectionShell className="pt-10">
      <Link href="/#work" className="link text-sm text-fg-dim hover:text-fg">
        ← Back to projects
      </Link>

      <header className="pb-8 pt-10">
        <p className="text-sm text-fg-faint">{project.eyebrow}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-fg-dim">
          {project.overview || project.description}
        </p>
      </header>

      <dl className="grid gap-x-8 gap-y-4 border-y border-line py-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
        {project.meta && (
          <>
            <div>
              <dt className="text-fg-faint">Role</dt>
              <dd className="mt-1 text-fg">{project.meta.role}</dd>
            </div>
            <div>
              <dt className="text-fg-faint">Duration</dt>
              <dd className="mt-1 text-fg">{project.meta.duration}</dd>
            </div>
            <div>
              <dt className="text-fg-faint">Context</dt>
              <dd className="mt-1 text-fg">{project.meta.context}</dd>
            </div>
          </>
        )}
        <div>
          <dt className="text-fg-faint">Links</dt>
          <dd className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
            {links.map((link) => (
              <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="link text-fg">
                {link.label}
              </a>
            ))}
            {!project.repo && <span className="text-fg-dim">Code is private (company project)</span>}
          </dd>
        </div>
      </dl>

      {cover && (
        <div className="mt-10 overflow-hidden rounded-md border border-line bg-bg-raised">
          <img src={cover} alt={`${project.title}`} className="w-full object-cover" />
        </div>
      )}

      <div className="mt-12 max-w-3xl space-y-10">
        {project.details && project.details.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold tracking-tight text-fg">What I did</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-fg-dim marker:text-fg-faint">
              {project.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </section>
        )}

        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="text-lg font-semibold tracking-tight text-fg">{s.title}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-fg-dim">{s.body}</p>
          </section>
        ))}

        <section>
          <h2 className="text-lg font-semibold tracking-tight text-fg">Stack</h2>
          <p className="mt-3 text-[15px] text-fg-dim">{project.stack.join(", ")}</p>
          {project.meta?.team && project.meta.team.length > 0 && (
            <p className="mt-2 text-sm text-fg-faint">Team: {project.meta.team.join(", ")}</p>
          )}
        </section>

        {rest.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold tracking-tight text-fg">More images</h2>
            <div className="mt-3">
              <PhotoStrip images={rest} caption={project.title} max={3} aspect="aspect-[16/10]" />
            </div>
          </section>
        )}
      </div>
    </SectionShell>
  );
}
