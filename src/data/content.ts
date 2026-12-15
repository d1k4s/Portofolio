export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  category: string;
  tagline: string;
  description: string;
  outcome: string;
  before?: string;
  stack: string[];
  image: string;
  links: {
    github?: string;
    demo?: string;
    caseStudy?: string;
  };
  pending?: {
    source?: boolean;
    demo?: boolean;
  };
}

export interface ExperienceItem {
  id: string;
  period: string;
  periodShort?: string;
  isCurrent?: boolean;
  role: string;
  company: string;
  location: string;
  description: string;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  skills: string[];
}

export interface AIQuestionPreset {
  id: string;
  label: string;
  query: string;
  answer: string;
}

export interface ContentDict {
  nav: {
    about: string;
    skills: string;
    projects: string;
    experience: string;
    contact: string;
    resume: string;
    resumeUpdating: string;
    themeLight: string;
    themeDark: string;
  };
  hero: {
    greeting: string;
    name: string;
    tagline: string;
    currentPrefix: string;
    currentCompany: string;
    currentRole: string;
    currentLocation: string;
    bio: string;
    ctaProjects: string;
    copyrightYear: string;
  };
  skills: {
    sectionTitle: string;
    sectionSubtitle: string;
    categories: SkillCategory[];
  };
  projects: {
    sectionTitle: string;
    sectionSubtitle: string;
    githubLabel: string;
    detailsLabel: string;
    sourceLabel: string;
    demoLabel: string;
    sourcePendingLabel: string;
    demoInProgressLabel: string;
    items: ProjectItem[];
  };
  experience: {
    sectionTitle: string;
    sectionSubtitle: string;
    currentRoleBadge: string;
    ongoingBadge: string;
    expandDetail: string;
    collapseDetail: string;
    items: ExperienceItem[];
  };
  contact: {
    sectionTitle: string;
    sectionSubtitle: string;
    emailLabel: string;
    whatsappLabel: string;
    whatsappDirect: string;
    formName: string;
    formEmail: string;
    formMessage: string;
    formSubmit: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    copyTooltip: string;
    copiedTooltip: string;
  };
  footer: {
    identityTitle: string;
    identitySubtitle: string;
    exploreTitle: string;
    contactTitle: string;
    finaleText: string;
    backToTop: string;
    crowdLabel: string;
    crowdSubtext: string;
    copyright: string;
  };
  aiAssistant: {
    badge: string;
    title: string;
    subtitle: string;
    placeholder: string;
    disclaimer: string;
    suggestedLabel: string;
    welcomeMessage: string;
    presets: AIQuestionPreset[];
    fallbackAnswer: string;
  };
}

const githubUrl = import.meta.env.VITE_GITHUB_URL || "";
const email = import.meta.env.VITE_EMAIL || "";
const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || "";

export const content: Record<'id' | 'en', ContentDict> = {
  id: {
    nav: {
      about: "Tentang",
      skills: "Keahlian",
      projects: "Proyek",
      experience: "Pengalaman",
      contact: "Kontak",
      resume: "Unduh CV",
      resumeUpdating: "CV sedang diperbarui",
      themeLight: "Mode Terang",
      themeDark: "Mode Gelap",
    },
    hero: {
      greeting: "Hai, aku",
      name: "Dwi Nafis.",
      tagline: "Full Stack Developer & AI Engineer.",
      currentPrefix: "Status saat ini",
      currentCompany: "Terbuka untuk ",
      currentRole: "Peluang Kerja & Freelance",
      currentLocation: "Indonesia (Remote / Onsite)",
      bio: "Saya membangun aplikasi lintas platform dari masalah operasional nyata klien.",
      ctaProjects: "Jelajahi Proyek",
      copyrightYear: "©2026",
    },
    skills: {
      sectionTitle: "Tech Stack",
      sectionSubtitle: "Teknologi yang saya pakai untuk membangun produk.",
      categories: [
        {
          title: "Frontend, UI/UX & Multiplatform",
          subtitle: "Aplikasi lintas platform, web UI responsif, prototipe dan desain antarmuka",
          skills: [
            "Flutter & Dart",
            "State Management",
            "React & TypeScript",
            "Vite & Next.js",
            "Tailwind CSS",
            "Electron Desktop",
            "Desain UI/UX (Figma, Adobe XD, Stitch)",
          ],
        },
        {
          title: "Backend, Database & DevOps",
          subtitle: "Arsitektur API dan webhook, basis data relasional dan realtime, otomasi CI/CD",
          skills: [
            "FastAPI & Flask",
            "Laravel & PHP",
            "PostgreSQL & MySQL",
            "SQLite",
            "Supabase & Firebase",
            "RESTful API & Webhooks",
            "Git & CI/CD Actions",
          ],
        },
        {
          title: "AI, Computer Vision & Data",
          subtitle: "Edge computer vision waktu nyata, model prediksi ML, pengolahan dan analisis data",
          skills: [
            "Python & PyTorch",
            "YOLOv8 Edge Vision",
            "OpenCV Stream Processing",
            "Pandas & NumPy",
            "Scikit Learn",
            "Data Visualization",
          ],
        },
      ],
    },
    projects: {
      sectionTitle: "Karya Terpilih.",
      sectionSubtitle: "Studi kasus aplikasi mobile, otomasi inventaris, platform web, dan sistem IoT.",
      githubLabel: "Lihat Semua di GitHub",
      detailsLabel: "Detail Kasus",
      sourceLabel: "Kode Sumber",
      demoLabel: "Kunjungi Proyek",
      sourcePendingLabel: "Kode Sumber belum tersedia",
      demoInProgressLabel: "Demo sedang dibuat",
      items: [
        {
          id: "asli-wangi-pos",
          title: "Aplikasi Kasir Asli Wangi",
          role: "Project Lead & Developer",
          category: "Aplikasi Mobile",
          tagline: "Sistem kasir untuk pesanan khusus dengan pembayaran otomatis tanpa potongan biaya.",
          description: "Aplikasi kasir untuk banyak cabang dengan antrean SQLite lokal dan sinkronisasi latar belakang. Transaksi tetap jalan saat jaringan putus.",
          outcome: "Pemilik usaha memangkas waktu antrean 40% dan berhenti membayar biaya admin.",
          before: "Antrean & Rekap Manual",
          stack: ["Flutter", "Provider", "Supabase", "WebHook", "Payment Gateway Internal", "Thermal ESC/POS"],
          image: "/projects/pos.png",
          links: {
            github: githubUrl,
            demo: githubUrl,
          },
          pending: {
            source: true,
            demo: true,
          },
        },
        {
          id: "sari-wangi-inventory",
          title: "Aplikasi Mobile & Desktop Sari Wangi",
          role: "Full Stack Mobile & Desktop App Developer",
          category: "Aplikasi Mobile & Desktop",
          tagline: "Manajemen inventaris kolaboratif untuk tim.",
          description: "Aplikasi lintas platform untuk melacak stok waktu nyata dan bekerja bersama antar anggota tim.",
          outcome: "Tim menaikkan akurasi stok 35% dan menekan kesalahan input manual.",
          before: "Pencatatan Stok Manual",
          stack: ["Flutter", "Supabase", "Electron.js", "Javascript"],
          image: "/projects/sariwangi-desktop.png",
          links: {
            github: githubUrl,
            demo: githubUrl,
          },
          pending: {
            source: true,
            demo: true,
          },
        },
        {
          id: "studyo.io-internship",
          title: "Magang Studyo.io",
          role: "Mobile Game Developer",
          category: "Magang Mobile",
          tagline: "Full Stack Game Developer, modul geometri.",
          description: "Membangun fitur game matematika dengan Flutter dan Dart, fokus pada state management dan UI/UX.",
          outcome: "Saya menulis ulang aplikasi Java ke Flutter dan menambah permainan matematika interaktif.",
          before: "Aplikasi Berbasis Java dengan Interaktivitas Terbatas",
          stack: ["Flutter", "Dart", "BLoC", "Riverpod", "SQLite"],
          image: "/projects/studyo.png",
          links: {
            github: "https://play.google.com/store/apps/details?id=com.studyo.studyo",
          },
        },
        {
          id: "datainsXbrin-internship",
          title: "Platform Web Pertanian Cerdas",
          role: "AI & Web Platform Developer",
          category: "Magang Website & Machine Learning",
          tagline: "Otomasi tabulasi statistik dan analitik.",
          description: "Platform ini memprediksi perubahan lingkungan akibat krisis iklim untuk menentukan jenis tanaman pangan dari data besar.",
          outcome: "Pengambil keputusan memilih komoditas pangan optimal per lahan dan melihat prediksi hasil panen dari Random Forest.",
          before: "Tabulasi Statistik Manual",
          stack: ["Laravel", "Laragon", "Random Forest", "Machine Learning"],
          image: "/projects/smartagri.png",
          links: {
            github: "https://www.youtube.com/watch?v=9vXtxnPggLw&t=439s",
          },
        },
        {
          id: "sultanfarm-internship",
          title: "Sistem Investasi & Monitoring Ternak Domba Waktu Nyata",
          role: "AI & Computer Vision Engineer",
          category: "Magang Website, Mobile & IoT",
          tagline: "Investasi dan monitoring ternak yang transparan.",
          description: "Platform agritech Matching Fund yang menghubungkan investor dengan peternak domba lokal lewat bagi hasil syariah. Portal investasi terhubung sensor IoT untuk memantau berat, kesehatan, dan kondisi kandang waktu nyata.",
          outcome: "Investor melihat telemetri ternak waktu nyata dan laporan keuangan syariah otomatis tanpa menunggu laporan manual. Riset IoT akademik masuk jalur komersial.",
          before: "Pencatatan Ternak Manual",
          stack: ["React/Next.js", "Laravel/Node.js", "PostgreSQL", "MQTT", "WebSockets", "ESP32 (IoT)", "Payment Gateway API"],
          image: "/projects/sultanfarm.png",
          links: {
            github: "https://drive.google.com/file/d/1TU7yozYvsn74m57q-LAYitN2ymO0jd8o/view?usp=sharing",
          },
        },
        {
          id: "porto-freelance",
          title: "Portofolio Editor Film & Pascaproduksi",
          role: "Freelance Web Developer",
          category: "Website Freelance",
          tagline: "Showcase editing film dan video dengan konsultasi WhatsApp langsung.",
          description: "Portofolio editorial untuk Satrya Sabil W., editor film di Jember. Saya menyusun dua tahun karyanya, dari film layar lebar dan video klip sampai iklan layanan masyarakat, dalam grid yang mudah dipindai. Calon klien masuk ke alur konsultasi proyek.",
          outcome: "Calon klien memindai karya dengan cepat, menghubungi lebih awal, dan melihat bukti proyek sebelumnya.",
          before: "Portofolio Manual / Google Drive",
          stack: ["React/Next.js", "Custom CSS", "WhatsApp Click to Chat API", "Vercel"],
          image: "/projects/porto.png",
          links: {
            github: "https://porto-digital-sabil.vercel.app/",
          },
        },
      ],
    },
    experience: {
      sectionTitle: "Jejak Langkah.",
      sectionSubtitle: "Perjalanan kerja di rekayasa perangkat lunak dan otomasi data.",
      currentRoleBadge: "Posisi Terkini",
      ongoingBadge: "Berjalan",
      expandDetail: "+ Detail",
      collapseDetail: "Ringkas",
      items: [
        {
          id: "sultan-farm",
          period: "September 2023 sampai Desember 2023",
          periodShort: "Sep 2023 s.d. Des 2023",
          isCurrent: false,
          role: "Computer Vision & Edge AI Engineer",
          company: "CV Sultan Farm MSIB",
          location: "Jember, Indonesia",
          description: "Membangun sistem computer vision 24/7 dengan Python, YOLOv8, dan Raspberry Pi 5 untuk menghitung ternak waktu nyata.",
        },
        {
          id: "intern-datains",
          period: "Agustus 2024 sampai Januari 2025",
          periodShort: "Agu 2024 s.d. Jan 2025",
          isCurrent: false,
          role: "AI & Web Developer",
          company: "PT DataIns X BRIN",
          location: "Yogyakarta, Indonesia",
          description: "Membangun platform web perencanaan tanam interaktif, menyambungkan data cuaca dan geospasial dari beberapa sumber, dan menerapkan model machine learning untuk memprediksi komoditas terbaik per lahan.",
        },
        {
          id: "remote-studyo",
          period: "Desember 2024 sampai Agustus 2025",
          periodShort: "Des 2024 s.d. Agu 2025",
          isCurrent: false,
          role: "Mobile Developer Intern",
          company: "Studyo.io",
          location: "London, Britania Raya (Remote)",
          description: "Mengembangkan mekanika gameplay dan UI geometri interaktif, membangun engine lintasan dan fisika 2D dengan Dart murni, merapikan state management, dan menyiapkan rilis beta tertutup untuk enterprise.",
        },
        {
          id: "freelance-sariwangi",
          period: "Februari 2026 sampai April 2026",
          periodShort: "Feb 2026 s.d. Apr 2026",
          isCurrent: false,
          role: "Collaborative Asset & Inventory Management System",
          company: "Sari Wangi Parfume",
          location: "Jember, Indonesia",
          description: "Mengembangkan sistem inventaris waktu nyata lintas platform, memangkas waktu verifikasi stok 50%, dan merancang notifikasi stok minimum serta pesanan pembelian ke pemasok.",
        },
        {
          id: "freelance-asliwangi",
          period: "Juni 2026 sampai Agustus 2026",
          periodShort: "Jun 2026 s.d. Agu 2026",
          isCurrent: false,
          role: "Mobile POS Cashier Application",
          company: "Asli Wangi Parfume",
          location: "Jember, Indonesia",
          description: "Membangun aplikasi kasir POS mobile dengan Flutter dan Supabase, memproses pembayaran tunai dan QRIS lewat webhook otomatis, dan menghubungkan printer thermal Bluetooth dengan protokol ESC/POS.",
        },
        {
          id: "polije-grad",
          period: "2021 sampai 2026",
          periodShort: "2021 sampai 2026",
          isCurrent: false,
          role: "Sarjana Terapan Teknik Informatika",
          company: "Politeknik Negeri Jember (POLIJE)",
          location: "Jember, Indonesia",
          description: "Riset tugas akhir mencakup arsitektur perangkat lunak, sinkronisasi data terdistribusi, dan model visi komputer waktu nyata.",
        },
        {
          id: "porto-freelance",
          period: "Oktober 2026 sampai November 2026",
          periodShort: "Okt 2026 s.d. Nov 2026",
          isCurrent: false,
          role: "Freelance Website",
          company: "Personal Branding",
          location: "Jember, Indonesia",
          description: "Portofolio editorial untuk editor film di Jember. Saya menyusun dua tahun karya pascaproduksi, dari film layar lebar dan video klip sampai iklan layanan masyarakat, dalam grid yang mudah dipindai. Calon klien masuk ke alur konsultasi proyek.",
        },
        {
          id: "makanlai-freelance",
          period: "September 2026 sampai sekarang",
          periodShort: "Sep 2026 s.d. sekarang",
          isCurrent: true,
          role: "Freelance Website",
          company: "MakanLai by Rafla",
          location: "Yogyakarta, Indonesia",
          description: "Website kuliner MakanLai by Rafla yang membawa cita rasa Minangkabau ke rumah pelanggan. Saya menampilkan katalog menu dan mengarahkan pesanan ke WhatsApp lewat Click to Chat API.",
        },
      ],
    },
    contact: {
      sectionTitle: "Mari Bekerja Sama.",
      sectionSubtitle: "Terbuka untuk proyek software, implementasi AI, dan kolaborasi profesional.",
      emailLabel: "Email Langsung",
      whatsappLabel: "Pesan Cepat WhatsApp",
      whatsappDirect: "Chat via WhatsApp",
      formName: "Nama Lengkap",
      formEmail: "Alamat Email",
      formMessage: "Pesan / Kebutuhan Proyek",
      formSubmit: "Kirim Pesan via Email",
      namePlaceholder: "cth. Dwi Nafis Mahardika",
      emailPlaceholder: "dika@gmail.com",
      messagePlaceholder: "Ceritakan proyek atau ide yang ingin diwujudkan.",
      copyTooltip: "Salin email",
      copiedTooltip: "Tersalin!",
    },
    footer: {
      identityTitle: "Dika.",
      identitySubtitle: "Full Stack Developer & AI Engineer.",
      exploreTitle: "Navigasi",
      contactTitle: "Kontak",
      finaleText: "Sampai jumpa.",
      backToTop: "Kembali ke Atas",
      crowdLabel: "Ruang Komunitas",
      crowdSubtext: "Gerakkan kursor untuk bermain dengan kerumunan avatar.",
      copyright: "© 2026 Dwi Nafis Mahardika. Seluruh hak cipta dilindungi.",
    },
    aiAssistant: {
      badge: "Porto AI",
      title: "Tanya Seputar Dwi",
      subtitle: "Pilih pertanyaan cepat di bawah atau ketik sendiri:",
      placeholder: "Tanyakan keahlian, proyek, atau pengalaman...",
      disclaimer: "Jawaban ini memakai data kredensial Dwi Nafis.",
      suggestedLabel: "Pertanyaan Cepat",
      welcomeMessage: "Halo. Saya asisten portofolio Dwi Nafis. Tanyakan keahlian, proyek, atau pengalaman kerjanya.",
      presets: [
        {
          id: "tech-stack",
          label: "Apa tech stack utama Dwi?",
          query: "Apa tech stack dan keahlian utama yang dikuasai Dwi?",
          answer: "Dwi Nafis menguasai tiga pilar utama:\n1. **Mobile & Frontend:** Flutter & Dart (BLoC/Riverpod), React, TypeScript, Tailwind CSS, serta Electron.\n2. **AI & Vision:** Python, PyTorch, YOLOv8, OpenCV, dan Pandas.\n3. **Backend & DevOps:** FastAPI, Laravel, PostgreSQL, SQLite, Supabase, dan Git & CI/CD.",
        },
        {
          id: "experience",
          label: "Latar belakang pendidikan & freelance?",
          query: "Ceritakan latar belakang pendidikan dan pengalaman freelance Dwi.",
          answer: "Dwi merupakan lulusan **Politeknik Negeri Jember (POLIJE)**, program D4 Teknik Informatika, dengan fokus riset arsitektur software, sinkronisasi data terdistribusi, dan visi komputer waktu nyata.\n\nSaat ini ia mengerjakan **MakanLai by Rafla**, website kuliner Minangkabau dengan pemesanan lewat WhatsApp. Sebelumnya ia membangun aplikasi POS Asli Wangi, sistem inventaris Sari Wangi, dan portofolio editor film Satrya Sabil.",
        },
        {
          id: "top-projects",
          label: "Apa saja proyek unggulannya?",
          query: "Apa proyek unggulan yang pernah dibangun oleh Dwi?",
          answer: "Dua proyek unggulan:\n• **Aplikasi POS Asli Wangi:** Kasir mobile yang tetap jalan tanpa jaringan, dengan sinkronisasi latar belakang tanpa race condition.\n• **Sistem Investasi & Monitoring Ternak Domba:** Platform agritech IoT dengan dashboard investor waktu nyata dan laporan keuangan syariah otomatis.",
        },
        {
          id: "contact-how",
          label: "Bagaimana cara merekrut atau menghubungi?",
          query: "Bagaimana cara terbaik untuk menghubungi atau mengajak kolaborasi?",
          answer: `Hubungi Dwi lewat:\n${email ? `• **Email:** ${email}\n` : ""}${whatsappNumber ? `• **WhatsApp:** ${whatsappNumber}\n` : ""}• **LinkedIn:** Dwi Nafis Mahardika\n• Atau mengisi formulir kontak di bagian bawah website ini.`,
        },
      ],
      fallbackAnswer: `Dwi Nafis bekerja dengan Flutter, React, FastAPI, Laravel, dan Edge Computer Vision (YOLOv8). Untuk pertanyaan spesifik atau penawaran proyek, ${whatsappNumber ? `hubungi WhatsApp ${whatsappNumber}` : "hubungi lewat formulir kontak"}${email ? ` atau email ${email}` : ""}.`,
    },
  },
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
      resume: "Download CV",
      resumeUpdating: "CV is being updated",
      themeLight: "Light Mode",
      themeDark: "Dark Mode",
    },
    hero: {
      greeting: "Hi, I'm",
      name: "Dwi Nafis.",
      tagline: "Full Stack Developer & AI Engineer.",
      currentPrefix: "Current status",
      currentCompany: "Open for ",
      currentRole: "Full time Roles & Freelance Work",
      currentLocation: "Indonesia (Remote / Onsite)",
      bio: "I build apps for mobile, desktop, and web from real operational problems.",
      ctaProjects: "Explore Works",
      copyrightYear: "©2026",
    },
    skills: {
      sectionTitle: "Tech Stack",
      sectionSubtitle: "Tools I use to build products.",
      categories: [
        {
          title: "Frontend, UI/UX & Multiplatform",
          subtitle: "Apps for mobile, desktop, and web, responsive UI, prototypes and interface design",
          skills: [
            "Flutter & Dart",
            "State Management",
            "React & TypeScript",
            "Vite & Next.js",
            "Tailwind CSS",
            "Electron Desktop",
            "UI/UX Design (Figma, Adobe XD, Stitch)",
          ],
        },
        {
          title: "Backend, Database & DevOps",
          subtitle: "API and webhook architecture, relational and realtime databases, CI/CD automation",
          skills: [
            "FastAPI & Flask",
            "Laravel & PHP",
            "PostgreSQL & MySQL",
            "SQLite",
            "Supabase & Firebase",
            "RESTful API & Webhooks",
            "Git & CI/CD Actions",
          ],
        },
        {
          title: "AI, Computer Vision & Data",
          subtitle: "Live edge computer vision, predictive ML models, data processing and analysis",
          skills: [
            "Python & PyTorch",
            "YOLOv8 Edge Vision",
            "OpenCV Stream Processing",
            "Pandas & NumPy",
            "Scikit Learn",
            "Data Visualization",
          ],
        },
      ],
    },
    projects: {
      sectionTitle: "Selected Works.",
      sectionSubtitle: "Case studies in mobile apps, inventory automation, web platforms, and IoT systems.",
      githubLabel: "Browse All on GitHub",
      detailsLabel: "Case Study",
      sourceLabel: "Source Code",
      demoLabel: "Live Prototype",
      sourcePendingLabel: "Source code not available yet",
      demoInProgressLabel: "Demo in progress",
      items: [
        {
          id: "asli-wangi-pos",
          title: "Asli Wangi Cashier Application",
          role: "Project Lead & Developer",
          category: "Mobile Application",
          tagline: "A cashier app for custom orders with instant checkout, digital payments, and no extra fees.",
          description: "A point of sale for multiple branches with local SQLite queues and background sync. Transactions keep running when the network drops.",
          outcome: "Owners cut checkout queue time by 40% and stopped paying admin fees.",
          before: "Manual Queue & Stock Recap",
          stack: ["Flutter", "Provider", "Supabase", "WebHook", "Internal Payment Gateway", "Thermal ESC/POS"],
          image: "/projects/pos.png",
          links: {
            github: githubUrl,
            demo: githubUrl,
          },
          pending: {
            source: true,
            demo: true,
          },
        },
        {
          id: "sari-wangi-inventory",
          title: "Sari Wangi Mobile & Desktop App",
          role: "Full Stack Mobile & Desktop App Developer",
          category: "Mobile & Desktop Application",
          tagline: "Collaborative inventory management for teams.",
          description: "An app for mobile and desktop with live stock tracking and team collaboration.",
          outcome: "Teams raised stock accuracy by 35% and cut manual entry errors.",
          before: "Manual Stock Records",
          stack: ["Flutter", "Supabase", "Electron.js", "Javascript"],
          image: "/projects/sariwangi-desktop.png",
          links: {
            github: githubUrl,
            demo: githubUrl,
          },
          pending: {
            source: true,
            demo: true,
          },
        },
        {
          id: "studyo.io-internship",
          title: "Studyo.io Internship",
          role: "Mobile Game Developer",
          category: "Internship Mobile",
          tagline: "Full Stack Game Developer, geometry module.",
          description: "Built math game features with Flutter and Dart, with focus on state management and UI/UX.",
          outcome: "I rewrote a Java app in Flutter and added interactive math games with a new design.",
          before: "Java Based App with Limited Interactivity",
          stack: ["Flutter", "Dart", "BLoC", "Riverpod", "SQLite"],
          image: "/projects/studyo.png",
          links: {
            github: "https://play.google.com/store/apps/details?id=com.studyo.studyo",
          },
        },
        {
          id: "datainsXbrin-internship",
          title: "Smart Agriculture Web Platform",
          role: "AI & Web Platform Developer",
          category: "Internship Website & Machine Learning",
          tagline: "Statistical tabulation and analytics automation.",
          description: "The platform predicts environmental change from the climate crisis to choose food crops, using big data analytics.",
          outcome: "Planners pick the best food crop for each field and read yield predictions from Random Forest.",
          before: "Manual Statistical Tabulation",
          stack: ["Laravel", "Laragon", "Random Forest", "Machine Learning"],
          image: "/projects/smartagri.png",
          links: {
            github: "https://www.youtube.com/watch?v=9vXtxnPggLw&t=439s",
          },
        },
        {
          id: "sultanfarm-internship",
          title: "Sheep Investment & Realtime Monitoring System",
          role: "AI & Computer Vision Engineer",
          category: "Internship Website, Mobile & IoT",
          tagline: "Transparent livestock investment and monitoring.",
          description: "A Matching Fund agritech platform that connects investors with local sheep farmers through Sharia profit sharing. The investment portal reads IoT sensors to track livestock weight, health, and barn conditions in real time.",
          outcome: "Investors see live livestock telemetry and automated Sharia financial reports without waiting for manual updates. The academic IoT research reached the market.",
          before: "Manual Livestock Records",
          stack: ["React/Next.js", "Laravel/Node.js", "PostgreSQL", "MQTT", "WebSockets", "ESP32 (IoT)", "Payment Gateway API"],
          image: "/projects/sultanfarm.png",
          links: {
            github: "https://drive.google.com/file/d/1TU7yozYvsn74m57q-LAYitN2ymO0jd8o/view?usp=sharing",
          },
        },
        {
          id: "porto-freelance",
          title: "Film Editor & Post Production Portfolio",
          role: "Freelance Web Developer",
          category: "Freelance Website",
          tagline: "Film and video editing showcase with direct WhatsApp consultation.",
          description: "An editorial portfolio for Satrya Sabil W., a film editor in Jember. I arranged two years of post production work, from feature films and music videos to public service announcements, in a grid that scans fast. Potential clients go straight into a project consultation flow.",
          outcome: "Clients scan the work fast, reach out sooner, and see proof of past projects.",
          before: "Manual Portfolio / Google Drive",
          stack: ["React/Next.js", "Custom CSS", "WhatsApp Click to Chat API", "Vercel"],
          image: "/projects/porto.png",
          links: {
            github: "https://porto-digital-sabil.vercel.app/",
          },
        },
      ],
    },
    experience: {
      sectionTitle: "Journey Roadmap.",
      sectionSubtitle: "A record of software engineering and data automation work.",
      currentRoleBadge: "Current Role",
      ongoingBadge: "Present",
      expandDetail: "+ Details",
      collapseDetail: "Collapse",
      items: [
        {
          id: "sultan-farm",
          period: "September 2023 to December 2023",
          periodShort: "Sep 2023 to Dec 2023",
          isCurrent: false,
          role: "Computer Vision & Edge AI Engineer",
          company: "CV Sultan Farm MSIB",
          location: "Jember, Indonesia",
          description: "Built a 24/7 computer vision system with Python, YOLOv8, and Raspberry Pi 5 to count livestock in real time.",
        },
        {
          id: "intern-datains",
          period: "August 2024 to January 2025",
          periodShort: "Aug 2024 to Jan 2025",
          isCurrent: false,
          role: "AI & Web Developer",
          company: "PT DataIns X BRIN",
          location: "Yogyakarta, Indonesia",
          description: "Built an interactive crop planning web platform, connected weather and geospatial data from several sources, and deployed machine learning models to predict the best crop for each field.",
        },
        {
          id: "remote-studyo",
          period: "December 2024 to August 2025",
          periodShort: "Dec 2024 to Aug 2025",
          isCurrent: false,
          role: "Mobile Developer Intern",
          company: "Studyo.io",
          location: "London, United Kingdom (Remote)",
          description: "Developed gameplay mechanics and an interactive geometry UI, built a 2D physics and trajectory engine in pure Dart, cleaned up state management, and prepared closed beta releases for enterprise.",
        },
        {
          id: "freelance-sariwangi",
          period: "February 2026 to April 2026",
          periodShort: "Feb 2026 to Apr 2026",
          isCurrent: false,
          role: "Collaborative Asset & Inventory Management System",
          company: "Sari Wangi Parfume",
          location: "Jember, Indonesia",
          description: "Built an inventory system for mobile and desktop with live stock updates, cut stock verification time by 50%, and designed low stock alerts plus supplier purchase orders.",
        },
        {
          id: "freelance-asliwangi",
          period: "June 2026 to August 2026",
          periodShort: "Jun 2026 to Aug 2026",
          isCurrent: false,
          role: "Mobile POS Cashier Application",
          company: "Asli Wangi Parfume",
          location: "Jember, Indonesia",
          description: "Built a mobile point of sale app with Flutter and Supabase, processed cash and QRIS payments through webhooks, and connected Bluetooth thermal printers with the ESC/POS protocol.",
        },
        {
          id: "polije-grad",
          period: "2021 to 2026",
          periodShort: "2021 to 2026",
          isCurrent: false,
          role: "Bachelor of Applied Science in Informatics Engineering",
          company: "State Polytechnic of Jember (POLIJE)",
          location: "Jember, Indonesia",
          description: "Final thesis research covered software architecture, distributed data synchronization, and computer vision models that run in real time.",
        },
        {
          id: "porto-freelance",
          period: "October 2026 to November 2026",
          periodShort: "Oct 2026 to Nov 2026",
          isCurrent: false,
          role: "Freelance Website",
          company: "Personal Branding",
          location: "Jember, Indonesia",
          description: "An editorial portfolio for a film editor in Jember. I arranged two years of post production work, from feature films and music videos to public service announcements, in a grid that scans fast. Potential clients go straight into a project consultation flow.",
        },
        {
          id: "makanlai-freelance",
          period: "September 2026 to present",
          periodShort: "Sep 2026 to present",
          isCurrent: true,
          role: "Freelance Website",
          company: "MakanLai by Rafla",
          location: "Yogyakarta, Indonesia",
          description: "A culinary website for MakanLai by Rafla that brings Minangkabau flavors to customers' doorsteps. I laid out the menu and routed orders through the WhatsApp Click to Chat API.",
        },
      ],
    },
    contact: {
      sectionTitle: "Let's Connect.",
      sectionSubtitle: "Open to software projects, AI integration, and freelance consulting.",
      emailLabel: "Direct Email",
      whatsappLabel: "Instant WhatsApp",
      whatsappDirect: "Chat via WhatsApp",
      formName: "Full Name",
      formEmail: "Email Address",
      formMessage: "Project Scope / Note",
      formSubmit: "Send Message via Email",
      namePlaceholder: "e.g. Dwi Nafis Mahardika",
      emailPlaceholder: "dika@gmail.com",
      messagePlaceholder: "Describe your project or collaboration ideas.",
      copyTooltip: "Copy email",
      copiedTooltip: "Copied!",
    },
    footer: {
      identityTitle: "Dika.",
      identitySubtitle: "Full Stack Developer & AI Engineer.",
      exploreTitle: "Explore",
      contactTitle: "Contact",
      finaleText: "See you around.",
      backToTop: "Back to Top",
      crowdLabel: "Crowd Playground",
      crowdSubtext: "Move the cursor to greet the crowd.",
      copyright: "© 2026 Dwi Nafis Mahardika. All rights reserved.",
    },
    aiAssistant: {
      badge: "Porto AI",
      title: "Ask About Dika",
      subtitle: "Click a quick question below or ask anything:",
      placeholder: "Ask about skills, projects, or background...",
      disclaimer: "Answers come from Dika's portfolio data.",
      suggestedLabel: "Quick Questions",
      welcomeMessage: "Hi. I am Dika's portfolio assistant. Ask about his skills, projects, or background.",
      presets: [
        {
          id: "tech-stack",
          label: "What is Dika's main tech stack?",
          query: "What is Dika's primary tech stack and core engineering competencies?",
          answer: "Dika's stack centers on three areas:\n1. **Mobile & Frontend:** Flutter & Dart (BLoC/Riverpod), React, TypeScript, Tailwind CSS, and Electron.\n2. **AI & Vision:** Python, PyTorch, YOLOv8, OpenCV, and Pandas.\n3. **Backend & DevOps:** FastAPI, Laravel, PostgreSQL, SQLite, Supabase, and Git & CI/CD.",
        },
        {
          id: "experience",
          label: "Education & freelance background?",
          query: "Tell me about Dika's education and freelance experience.",
          answer: "Dika graduated from **State Polytechnic of Jember (POLIJE)** with a D4 degree in Informatics Engineering. His thesis research covered software architecture, distributed data synchronization, and computer vision that runs in real time.\n\nHis current project is **MakanLai by Rafla**, a Minangkabau food website with WhatsApp ordering. Earlier projects include the Asli Wangi POS app, the Sari Wangi inventory system, and a film editor portfolio for Satrya Sabil.",
        },
        {
          id: "top-projects",
          label: "Key featured projects?",
          query: "What are Dika's most impressive projects?",
          answer: "Two featured projects:\n• **Asli Wangi POS Application:** A mobile POS that works offline with background sync and no race conditions.\n• **Sheep Investment & Monitoring System:** An IoT agritech platform with a live investor dashboard and automated Sharia reporting.",
        },
        {
          id: "contact-how",
          label: "How to hire or contact Dika?",
          query: "How can I get in touch with Dika for job opportunities or projects?",
          answer: `Reach Dika at:\n${email ? `• **Email:** ${email}\n` : ""}${whatsappNumber ? `• **WhatsApp:** ${whatsappNumber}\n` : ""}• **LinkedIn:** Dwi Nafis Mahardika\n• Or leave a message in the Contact section below.`,
        },
      ],
      fallbackAnswer: `Dika Nafis works with Flutter, React, FastAPI, Laravel, and Edge Computer Vision (YOLOv8). For specific questions or contract work, ${whatsappNumber ? `message him on WhatsApp at ${whatsappNumber}` : "use the Contact form below"}${email ? ` or email ${email}` : ""}.`,
    },
  },
};
