import { profile } from "@/data/profile";
import { ContactCard } from "@/components/ContactCard";
import { PageIntro } from "@/components/PageIntro";
import { SectionShell } from "@/components/SectionShell";

export default function ContactPage() {
  return (
    <SectionShell>
      <PageIntro title="Contact">
        <p>
          Terbuka untuk posisi atau magang di bidang machine learning, deep learning, dan data
          science, juga kolaborasi riset. Email paling cepat; biasanya saya membalas dalam 1–2 hari kerja.
        </p>
      </PageIntro>

      <ul className="border-t border-line">
        <ContactCard
          label="Email"
          value={profile.email}
          href={`mailto:${profile.email}`}
          copyValue={profile.email}
        />
        <ContactCard
          label="LinkedIn"
          value="in/farhan-hamzah"
          href={profile.linkedin}
          copyValue={profile.linkedin}
        />
        <ContactCard
          label="GitHub"
          value="farhan-hamzah"
          href={profile.github}
          copyValue={profile.github}
        />
      </ul>

      <p className="mt-6 text-sm text-fg-faint">
        {profile.location} (WIB, GMT+7) ·{" "}
        <a href={profile.cvUrl} className="link text-fg">
          CV (PDF)
        </a>
      </p>
    </SectionShell>
  );
}
