import Link from "next/link";
import { ResultsTable } from "@/components/ResultsTable";
import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { SectionShell } from "@/components/SectionShell";
import { competitions } from "@/data/competitions";
import { projects, inProgress } from "@/data/projects";

export default function Home() {
  const dataProjects = projects.filter((p) => p.track !== "software");
  const softwareProjects = projects.filter((p) => p.track === "software");

  return (
    <>
      <Hero />

      <SectionShell id="results" className="pb-20">
        <SectionHeader
          title="Competition results"
          aside={
            <Link href="/competitions" className="link text-fg">
              Write-ups
            </Link>
          }
        />
        <ResultsTable items={competitions} />
      </SectionShell>

      <SectionShell id="work" className="scroll-mt-6 pb-20">
        <SectionHeader title="Machine learning & deep learning projects" />
        <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
          {dataProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </SectionShell>

      {softwareProjects.length > 0 && (
        <SectionShell className="pb-20">
          <SectionHeader title="Software engineering" />
          <ul className="border-t border-line">
            {softwareProjects.map((p) => (
              <li
                key={p.id}
                className="grid gap-1 border-b border-line py-4 sm:grid-cols-[14rem_1fr] sm:gap-6"
              >
                <Link
                  href={`/projects/${p.id}`}
                  className="text-[15px] font-medium text-fg hover:text-accent"
                >
                  {p.title}
                </Link>
                <div>
                  <p className="text-[15px] leading-relaxed text-fg-dim">{p.description}</p>
                  <p className="mt-1 text-sm text-fg-faint">{p.stack.join(", ")}</p>
                </div>
              </li>
            ))}
          </ul>
        </SectionShell>
      )}

      <SectionShell>
        <SectionHeader title="Current research" />
        <div className="max-w-3xl">
          <h3 className="text-[15px] font-medium text-fg">{inProgress.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-fg-dim">{inProgress.description}</p>
          <p className="mt-2 text-sm text-fg-faint">{inProgress.stack.join(", ")}</p>
        </div>
      </SectionShell>
    </>
  );
}
