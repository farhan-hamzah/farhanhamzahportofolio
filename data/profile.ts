export const profile = {
  name: "Farhan Hamzah",
  tagline: "ML Engineer · Data Scientist · Data Analyst",
  roles: ["ML Engineer", "Data Scientist", "Data Analyst"],
  location: "Bandung, ID",
  bio: "Informatics student at Telkom University focused on machine learning and deep learning: time-series forecasting, computer vision, and vision-language models. I build models, validate them without leakage, and deploy them behind APIs people can use. I built forecasting models during internships at PT Suvarna Media Informatika and Selaras Group, and placed 3rd at LOGIKA UI and MineToday 2026.",
  email: "farhanhamzah125@gmail.com",
  github: "https://github.com/farhan-hamzah",
  linkedin: "https://www.linkedin.com/in/farhan-hamzah/",
  cvUrl: "/CV Farhan Hamzah English Version.pdf",
  photo: {
    primary: "/images/about/photo/Formal.jpg",
    candid: [
      "/images/about/photo/WhatsApp Image 2026-07-17 at 08.31.36.jpeg",
      "/images/about/photo/WhatsApp Image 2026-07-17 at 08.32.25.jpeg",
    ],
  },
  quickFacts: [
    "Semester 5, Informatika. Fakultas Informatika, Telkom University.",
    "Mantan Data Analyst & ML Intern di PT. Suvarna Media Informatika (Department Developer), mengembangkan solusi predictive analytics untuk data time-series skala besar.",
    "IT Assistant Intern (remote) di Selaras Group, Jul–Okt 2026, dengan fokus pekerjaan membangun model forecasting dan model machine learning lainnya.",
    "Sedang menggarap riset Vision-Language Model untuk perbandingan citra medis longitudinal (chest X-ray & skin monitoring). Melacak kondisi pasien lintas kunjungan seperti cara dokter membaca progres.",
    "Head of Competitions di Computing Laboratory, sekaligus anggota aktif di AI Engineering Division & Artificial Intelligence Laboratory.",
    "Fun fact: pernah menghabiskan berhari-hari debugging CUDA/DataLoader issue di Windows gara-gara RTX 5060 Ti pakai arsitektur Blackwell yang belum sepenuhnya kompatibel dengan library ML standar.",
  ],
  // Urutan dari ML/DL ke pendukungnya. Isinya diambil dari tools yang benar-benar dipakai
  // di proyek, kompetisi, dan magang (lihat data/projects.ts & data/competitions.ts).
  skills: [
    {
      group: "Deep learning",
      items: [
        "PyTorch",
        "TensorFlow / Keras",
        "CNN / ResNet",
        "Vision-language models",
        "LoRA fine-tuning",
        "Hugging Face",
      ],
    },
    {
      group: "Machine learning",
      items: [
        "Scikit-learn",
        "LightGBM",
        "XGBoost",
        "CatBoost",
        "Time-series forecasting",
        "Learning-to-rank",
        "Conformal prediction",
      ],
    },
    {
      group: "Data",
      items: [
        "Python",
        "Pandas",
        "SQL (PostgreSQL)",
        "Feature engineering",
        "TimeSeriesSplit / GroupKFold",
      ],
    },
    { group: "Deployment", items: ["FastAPI", "Docker", "Streamlit", "Hugging Face Spaces"] },
    { group: "Software", items: ["Spring Boot", "React", "Next.js", "Go (Gin)"] },
  ],
} as const;
