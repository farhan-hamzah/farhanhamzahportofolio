import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { PageIntro } from "@/components/PageIntro";
import { SectionShell } from "@/components/SectionShell";
import { experiences } from "@/data/experience";

export default function ExperiencePage() {
  return (
    <SectionShell>
      <PageIntro title="Experience">
        <p>
          Dua magang dengan pekerjaan utama di machine learning (forecasting dan evaluasi model),
          dua laboratorium riset AI di kampus, memimpin tim kompetisi, mengajar sebagai asisten
          praktikum, dan saat ini menjadi Google Student Ambassador.
        </p>
      </PageIntro>

      <ExperienceTimeline items={experiences} />
    </SectionShell>
  );
}
