import Link from "next/link";
import { profile } from "@/data/profile";
import { SectionShell } from "@/components/SectionShell";
import { AboutPhoto } from "@/components/AboutPhoto";

// Satu baris per bidang, diurutkan dari ML/DL. Masing-masing ditopang bukti dari proyek/kompetisi/magang.
const roles = [
  {
    title: "Deep learning",
    body: "Melatih dan fine-tune model untuk citra dan teks: CNN dan ResNet50 untuk klasifikasi citra, ResNet1D untuk ECG 12-lead, dan saat ini vision-language model (BiomedCLIP + Gemma-2B dengan LoRA) untuk menyusun laporan chest X-ray.",
  },
  {
    title: "Machine learning",
    body: "Model forecasting time-series di dua magang (PT Suvarna Media Informatika dan Selaras Group), gradient boosting dan ensemble, learning-to-rank, sampai conformal prediction. Divalidasi tanpa leakage dengan TimeSeriesSplit dan GroupKFold; pendekatan ini yang saya pakai di LOGIKA UI dan MineToday 2026.",
  },
  {
    title: "ML engineering",
    body: "Membawa model keluar dari notebook: API dengan FastAPI, container dengan Docker, dan deploy ke Streamlit, Hugging Face Spaces, atau Vercel. Termasuk menguji kualitas output LLM lewat eksperimen prompt.",
  },
  {
    title: "Data analysis",
    body: "Membersihkan dan mengeksplorasi data sebelum pemodelan: deteksi outlier, dekomposisi tren dan musiman, serta evaluasi dengan RMSE, MAE, dan MAPE.",
  },
];

export default function AboutPage() {
  return (
    <SectionShell className="pt-14 sm:pt-20">
      <div className="grid gap-12 md:grid-cols-[16rem_1fr] md:gap-14">
        <div className="max-w-[16rem]">
          <AboutPhoto />
        </div>

        <div className="min-w-0">
          <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">About</h1>

          <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-fg-dim">
            <p>{profile.bio}</p>
            <p>
              Saya bekerja di antara analisis, pemodelan, dan implementasi. Buat saya, model yang
              bagus bukan cuma soal skor di validation set, tapi juga soal apakah datanya dipahami
              dengan benar, hasilnya bisa dijelaskan, dan sistemnya bisa dipakai orang lain.
            </p>
          </div>

          <section className="mt-12">
            <h2 className="text-lg font-semibold tracking-tight text-fg">What I do</h2>
            <dl className="mt-4 border-t border-line">
              {roles.map((r) => (
                <div
                  key={r.title}
                  className="grid gap-1 border-b border-line py-4 sm:grid-cols-[10rem_1fr] sm:gap-6"
                >
                  <dt className="text-[15px] font-medium text-fg">{r.title}</dt>
                  <dd className="text-[15px] leading-relaxed text-fg-dim">{r.body}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-12">
            <h2 className="text-lg font-semibold tracking-tight text-fg">Toolkit</h2>
            <dl className="mt-4 border-t border-line">
              {profile.skills.map((group) => (
                <div
                  key={group.group}
                  className="grid gap-1 border-b border-line py-3 sm:grid-cols-[10rem_1fr] sm:gap-6"
                >
                  <dt className="text-[15px] text-fg-faint">{group.group}</dt>
                  <dd className="text-[15px] text-fg">{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-12">
            <h2 className="text-lg font-semibold tracking-tight text-fg">Quick facts</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-fg-dim marker:text-fg-faint">
              {profile.quickFacts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </section>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <a href={profile.cvUrl} className="link font-medium text-fg">
              CV (PDF)
            </a>
            <Link href="/contact" className="link text-fg">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
