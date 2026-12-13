import { CompetitionCard } from "@/components/CompetitionCard";
import { PageIntro } from "@/components/PageIntro";
import { SectionShell } from "@/components/SectionShell";
import { competitions } from "@/data/competitions";

export default function CompetitionsPage() {
  return (
    <SectionShell>
      <PageIntro title="Competitions">
        <p>
          Kompetisi data science, data mining, dan esai ilmiah tingkat nasional yang saya ikuti
          mewakili Telkom University di 2026. Tiap entri berisi pendekatan, metrik, dan link ke
          repository.
        </p>
      </PageIntro>

      <div className="border-b border-line">
        {competitions.map((item) => (
          <CompetitionCard key={item.id} item={item} />
        ))}
      </div>
    </SectionShell>
  );
}
