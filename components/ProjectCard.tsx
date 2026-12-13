import Link from "next/link";
import type { Project } from "@/lib/types";

export function ProjectCard({ project }: { project: Project }) {
  const cover = project.images?.[0];
  const hasDetail = Boolean(project.details && project.details.length > 0);
  const href = `/projects/${project.id}`;
  const external = project.links ?? [];

  return (
    <article className="flex min-w-0 flex-col">
      {cover && (
        <Link
          href={hasDetail ? href : (project.links?.[0]?.url ?? "#")}
          tabIndex={-1}
          aria-hidden
          className="mb-4 block aspect-[16/10] overflow-hidden rounded-md border border-line bg-bg-raised"
        >
          <img src={cover} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
        </Link>
      )}

      <p className="text-sm text-fg-faint">{project.eyebrow}</p>
      <h3 className="mt-1 text-lg font-semibold tracking-tight text-fg">
        {hasDetail ? (
          <Link href={href} className="hover:text-accent">
            {project.title}
          </Link>
        ) : (
          project.title
        )}
      </h3>

      <p className="mt-2 text-[15px] leading-relaxed text-fg-dim">{project.description}</p>

      <p className="mt-3 text-sm text-fg-faint">{project.stack.join(", ")}</p>

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
        {hasDetail && (
          <Link href={href} className="link font-medium text-fg">
            Details
          </Link>
        )}
        {external.map((link) => (
          <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="link text-fg">
            {link.label}
          </a>
        ))}
        {!project.repo && <span className="text-fg-faint">Code is private (company project)</span>}
      </div>
    </article>
  );
}
