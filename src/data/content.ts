export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  outcome: string;
  stack: string[];
  image: string;
  links: {
    github?: string;
    demo?: string;
    caseStudy?: string;
  };
}

export interface ExperienceItem {
  id: string;
  period: string;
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

export const content: Record<'id' | 'en', ContentDict> = {
  id: {
    nav: {
      about: "Tentang",
      skills: "Keahlian",
      projects: "Proyek",
      experience: "Pengalaman",
      contact: "Kontak",
      resume: "Unduh CV",
      themeLight: "Mode Terang",
      themeDark: "Mode Gelap",
    },
    hero: {
      greeting: "Hi, Aku",
      name: "Dwi Nafis.",
      tagline: "Full Stack Developer & Ai Engineer.",
      currentPrefix: "Status saat ini",
      currentCompany: "Terbuka untuk ",
      currentRole: "Peluang Kerja & Freelance",
      currentLocation: "Indonesia (Remote / Onsite)",
      bio: "Saya merancang aplikasi lintas platform yang terintegrasi dari setiap tantangan nyata klien.",
      ctaProjects: "Jelajahi Proyek",
      copyrightYear: "©2026",
    },
    skills: {
      sectionTitle: "Tech Stack",
      sectionSubtitle: "Teknologi di balik setiap solusi digital.",
      categories: [
        {
          title: "Frontend, UI/UX & Multiplatform",
          subtitle: "Aplikasi Lintas Platform, Web UI Responsif, Prototipe & Desain Antarmuka",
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
          subtitle: "Arsitektur API & Webhooks, Basis Data Relasional & Realtime, Otomasi CI/CD",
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
          subtitle: "Edge Computer Vision Real-Time, Model Prediksi ML, Pengolahan & Analisis Data",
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
      sectionSubtitle: "Studi kasus implementasi nyata dalam otomasi industri, point-of-sale transaksi cepat, dan sistem cerdas.",
      githubLabel: "Lihat Semua di GitHub",
      detailsLabel: "Detail Kasus",
      sourceLabel: "Kode Sumber",
      demoLabel: "Kunjungi Proyek",
      items: [
        {
          id: "asli-wangi-pos",
          title: "Asli Wangi POS Engine",
          category: "Mobile & Offline-First POS",
          tagline: "Sistem Kasir Offline-First Berlatensi Rendah",
          description: "Aplikasi kasir multi-cabang dengan arsitektur sinkronisasi batch latar belakang. Tetap beroperasi 100% tanpa jaringan internet dan melakukan rekonsiliasi data otomatis saat koneksi pulih tanpa menimbulkan race conditions.",
          outcome: "Memangkas waktu antrian kasir hingga 40% dan mencegah kehilangan data transaksi selama downtime jaringan.",
          stack: ["Flutter", "Dart", "SQLite", "Laravel REST API", "Printer Thermal ESC/POS"],
          image: "/projects/pos.png",
          links: {
            github: "https://github.com/REDACTED",
            demo: "https://github.com/REDACTED",
          },
        },
        {
          id: "vision-defect-inspector",
          title: "Industrial Defect Inspector",
          category: "Edge AI & Computer Vision",
          tagline: "Inspeksi Visual Cacat Produksi Real-time",
          description: "Sistem computer vision terintegrasi pada jalur konveyor untuk mendeteksi anomali produk secara real-time pada 60 FPS menggunakan model YOLOv8 yang dioptimalkan untuk perangkat tepi mini PC.",
          outcome: "Mencapai akurasi deteksi 94.6% dengan latensi inferensi di bawah 45 milidetik per frame.",
          stack: ["Python", "YOLOv8", "OpenCV", "FastAPI", "Electron GUI"],
          image: "/projects/defect.png",
          links: {
            github: "https://github.com/REDACTED",
          },
        },
        {
          id: "smart-analytics-dashboard",
          title: "BPS Data Intelligence Hub",
          category: "Data Engineering & Dashboard",
          tagline: "Platform Analitik dan Otomasi Tabulasi Statistik",
          description: "Pipeline agregasi dan pembersihan data survei otomatis berskala regional, dilengkapi antarmuka web interaktif untuk visualisasi indikator makroekonomi dan kependudukan.",
          outcome: "Mempercepat siklus validasi dan publikasi data statistik dari mingguan menjadi harian.",
          stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Tailwind CSS"],
          image: "/projects/analytics.png",
          links: {
            github: "https://github.com/REDACTED",
          },
        },
      ],
    },
    experience: {
      sectionTitle: "Jejak Langkah.",
      sectionSubtitle: "Perjalanan profesional dalam rekayasa perangkat lunak dan otomasi data.",
      currentRoleBadge: "Posisi Terkini",
      ongoingBadge: "Berjalan",
      expandDetail: "+ Detail",
      collapseDetail: "- Ringkas",
      items: [
        {
          id: "sultan-farm",
          period: "September 2023 – Desember 2023",
          isCurrent: false,
          role: "Computer Vision & Edge AI Engineer",
          company: "CV Sultan Farm MSIB",
          location: "Jember, Indonesia",
          description: "Mendesain dan menerapkan sistem computer vision 24/7 menggunakan Python, YOLOv8, dan Raspberry Pi 5 untuk otomasi penghitungan ternak secara real-time.",
        },
        {
          id: "intern-datains",
          period: "Agustus 2024 – Januari 2025",
          isCurrent: false,
          role: "AI & Web Developer",
          company: "PT DataIns X BRIN",
          location: "Yogyakarta, Indonesia",
          description: "Membangun platform web perencanaan tanam interaktif, mengintegrasikan data cuaca dan geospasial multi-sumber, serta menerapkan model machine learning untuk prediksi komoditas lahan optimal.",
        },
        {
          id: "remote-studyo",
          period: "Desember 2024 – Agustus 2025",
          isCurrent: false,
          role: "Mobile Developer Intern",
          company: "Studyo.io",
          location: "London, Britania Raya (Remote)",
          description: "Mengembangkan mekanika gameplay dan UI geometri matematika interaktif, membangun engine kalkulasi lintasan dan fisika 2D kustom dengan Dart murni, merestrukturisasi state management aplikasi, serta menyiapkan rilis distribusi beta tertutup enterprise.",
        },
        {
          id: "freelance-sariwangi",
          period: "Februari 2026 – April 2026",
          isCurrent: false,
          role: "Collaborative Asset & Inventory Management System",
          company: "Sari Wangi Parfume",
          location: "Jember, Indonesia",
          description: "Mengembangkan sistem manajemen inventaris real-time multiplatform, memangkas durasi verifikasi stok hingga 50%, dan merancang sistem notifikasi otomatis stok minimum serta pesanan pembelian ke pemasok.",
        },
        {
          id: "freelance-asliwangi",
          period: "Juni 2026 – Agustus 2026",
          isCurrent: false,
          role: "Mobile POS Cashier Application",
          company: "Asli Wangi Parfume",
          location: "Jember, Indonesia",
          description: "Merekayasa aplikasi kasir point-of-sale (POS) mobile end-to-end menggunakan Flutter dan Supabase, menerapkan pemrosesan pembayaran ganda (Tunai & QRIS) dengan webhook otomatis, serta mengintegrasikan konektivitas printer thermal Bluetooth via protokol ESC/POS.",
        },
        {
          id: "polije-grad",
          period: "2021 — 2026",
          isCurrent: false,
          role: "Sarjana Terapan Teknik Informatika",
          company: "Politeknik Negeri Jember (POLIJE)",
          location: "Jember, Indonesia",
          description: "Fokus riset tugas akhir pada arsitektur perangkat lunak, sistem sinkronisasi data terdistribusi, dan model visi komputer real-time.",
        },
        {
          id: "porto-freelance",
          period: "Oktober 2026 – November 2026",
          isCurrent: false,
          role: "Freelance Website",
          company: "Personal Branding",
          location: "Jember, Indonesia",
          description: "Portofolio digital bergaya editorial yang elegan, dirancang untuk seorang Digital Imaging Technician (DIT) dan Editor Video asal Jember. Situs ini merangkum dua tahun karya pascaproduksi mulai dari film layar lebar, video klip musik, hingga iklan layanan masyarakat ke dalam tata letak grid yang rapi dan mudah dipindai, sekaligus mengarahkan calon klien secara langsung ke alur konsultasi proyek yang disesuaikan.",
        },
        {
          id: "makanlai-freelance",
          period: "September 2026 – Sekarang",
          isCurrent: true,
          role: "Freelance Website",
          company: "MakanLai by Rafla",
          location: "Yogyakarta, Indonesia",
          description: "Website kuliner untuk MakanLai by Rafla yang menghadirkan cita rasa autentik Minangkabau langsung ke rumah pelanggan. Platform ini menampilkan katalog menu andalan secara menarik dan mempermudah proses pemesanan makanan secara langsung melalui WhatsApp Click-to-Chat API.",
        },
      ],
    },
    contact: {
      sectionTitle: "Mari Bekerja Sama.",
      sectionSubtitle: "Terbuka untuk diskusi proyek rekayasa software, implementasi AI, atau peluang kolaborasi profesional.",
      emailLabel: "Surel Langsung",
      whatsappLabel: "Pesan Cepat WhatsApp",
      whatsappDirect: "Chat via WhatsApp",
      formName: "Nama Lengkap",
      formEmail: "Alamat Surel",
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
      contactTitle: "Saluran",
      finaleText: "Sampai jumpa.",
      backToTop: "Kembali ke Atas",
      crowdLabel: "Ruang Komunitas",
      crowdSubtext: "Gerakkan kursor untuk berinteraksi dengan kerumunan avatar.",
      copyright: "© 2026 Dwi Nafis Mahardika. Seluruh hak cipta dilindungi.",
    },
    aiAssistant: {
      badge: "Porto AI",
      title: "Tanya Seputar Dwi",
      subtitle: "Pilih pertanyaan cepat di bawah atau ketik langsung:",
      placeholder: "Tanyakan keahlian, proyek, atau pengalaman...",
      disclaimer: "Menjawab instan berdasarkan data kredensial asli Dwi Nafis.",
      suggestedLabel: "Pertanyaan Cepat",
      welcomeMessage: "Halo! Saya asisten pintar portofolio Dwi Nafis. Ada yang ingin Anda ketahui tentang keahlian, proyek, atau pengalaman kerjanya?",
      presets: [
        {
          id: "tech-stack",
          label: "Apa tech stack utama Dwi?",
          query: "Apa tech stack dan keahlian utama yang dikuasai Dwi?",
          answer: "Dwi Nafis menguasai tiga pilar utama:\n1. **Mobile & Frontend:** Flutter & Dart (BLoC/Riverpod), React, TypeScript, Tailwind CSS, serta Electron.\n2. **AI & Vision:** Python, PyTorch, YOLOv8 (Edge Detection & Concurrency), OpenCV, dan Pandas.\n3. **Backend & DevOps:** FastAPI, Laravel (PHP), PostgreSQL, SQLite, dan Docker.",
        },
        {
          id: "experience",
          label: "Pengalaman di BPS & Polije?",
          query: "Ceritakan latar belakang pengalaman kerja Dwi saat ini dan pendidikannya?",
          answer: "Dwi saat ini aktif di **BPS (Badan Pusat Statistik) Kabupaten Jember** sebagai Full Stack Engineer & Data Specialist (membangun ETL pipeline otomatis dan dashboard statistik).\n\nIa merupakan lulusan Sarjana Terapan Teknik Informatika dari **Politeknik Negeri Jember (POLIJE)** dengan fokus riset pada arsitektur software dan visi komputer.",
        },
        {
          id: "top-projects",
          label: "Apa saja proyek unggulannya?",
          query: "Apa proyek unggulan yang pernah dibangun oleh Dwi?",
          answer: "Dua proyek paling menonjol:\n• **Asli Wangi POS Engine:** Sistem kasir multiplatform offline-first dengan sinkronisasi background aman tanpa race conditions.\n• **Industrial Defect Inspector:** Deteksi kecacatan visual produk real-time pada 60 FPS menggunakan YOLOv8 teroptimasi di edge mini-PC.",
        },
        {
          id: "contact-how",
          label: "Bagaimana cara merekrut/menghubungi?",
          query: "Bagaimana cara terbaik untuk menghubungi atau mengajak kolaborasi?",
          answer: "Anda dapat menghubungi Dwi langsung melalui:\n• **Email:** REDACTED@example.com\n• **WhatsApp:** +62 000 0000 0000\n• **LinkedIn:** linkedin.com/in/REDACTED\n• Atau mengisi formulir kontak di bagian bawah website ini.",
        },
      ],
      fallbackAnswer: "Terima kasih atas pertanyaannya! Dwi Nafis adalah Software Engineer yang berfokus pada Flutter, React, FastAPI/Laravel, dan Edge Computer Vision (YOLOv8). Untuk diskusi spesifik atau penawaran proyek, silakan hubungi langsung via WhatsApp +62 000 0000 0000 atau email REDACTED@example.com.",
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
      themeLight: "Light Mode",
      themeDark: "Dark Mode",
    },
    hero: {
      greeting: "Hi, I'm",
      name: "Dwi Nafis.",
      tagline: "Full Stack Developer & Ai Engineer.",
      currentPrefix: "Current status",
      currentCompany: "Open for",
      currentRole: "Opportunities Work & Freelance",
      currentLocation: "Indonesia (Remote / Onsite)",
      bio: "I turn real world client challenges into seamless cross platform apps.",
      ctaProjects: "Explore Works",
      copyrightYear: "©2026",
    },
    skills: {
      sectionTitle: "Tech Stack",
      sectionSubtitle: "Tools & stack behind the craft.",
      categories: [
        {
          title: "Frontend, UI/UX & Multiplatform",
          subtitle: "Cross Platform Apps, Responsive Web UI, Design to Code Prototyping",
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
          subtitle: "RESTful APIs & Webhooks, Relational & Realtime Databases, CI/CD Automation",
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
          subtitle: "Real Time Edge Vision, Predictive ML Models, Data Processing & Analytics",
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
      sectionSubtitle: "Case studies in industrial manufacturing automation, high-speed point-of-sale engines, and statistical platforms.",
      githubLabel: "Browse All on GitHub",
      detailsLabel: "Case Study",
      sourceLabel: "Source Code",
      demoLabel: "Live Prototype",
      items: [
        {
          id: "asli-wangi-pos",
          title: "Asli Wangi POS Application",
          category: "Mobile Application",
          tagline: "Low-Latency Offline-First POS System",
          description: "Multi-branch point of sale engineered around local SQLite queues and conflict-free background synchronization. Operates smoothly during total network blackouts.",
          outcome: "Decreased checkout queue wait times by 40% and eradicated inventory reconciliation discrepancies.",
          stack: ["Flutter", "Supabase", "WebHook", "Internal Payment Gateaway", "Thermal ESC/POS"],
          image: "/projects/pos.png",
          links: {
            github: "https://github.com/REDACTED",
            demo: "https://github.com/REDACTED",
          },
        },
        {
          id: "sari-wangi-inventory",
          title: "Sari Wangi Mobile & Desktop App",
          category: "Mobile & Desktop Application",
          tagline: "Collaborative Inventory Management",
          description: "A cross-platform mobile application designed for real-time inventory tracking and collaboration among team members.",
          outcome: "Improved inventory accuracy by 35% and reduced manual data entry errors.",
          stack: ["Flutter", "Javascript", "Firebase", "Electron"],
          image: "/projects/sariwangi-desktop.png",
          links: {
            github: "https://github.com/REDACTED",
            demo: "https://github.com/REDACTED",
          },
        },
        {
          id: "studyo.io-internship",
          title: "Studyo.io Internship",
          category: "Internship Mobile",
          tagline: "Mobile Developer",
          description: "Gained hands-on experience in mobile app development using Flutter and Dart, focusing on state management and UI/UX design.",
          outcome: "Developed a functional mobile application and contributed to the team's development process.",
          stack: ["Flutter", "Dart", "BLoC", "Riverpod", "SQLite"],
          image: "/projects/studyo.png",
          links: {
            github: "https://github.com/REDACTED",
            demo: "https://github.com/REDACTED",
          },
        },
        {
          id: "datainsXbrin-internship",
          title: "Smart Agriculture Web Platform",
          category: "Internship Website & Machine Learning",
          tagline: "Statistical Tabulation & Analytics Automation",
          description: "Predicting Environmental Changes Due to the Climate Crisis for Determining Food Crop Types Using Big-Data Analytics.",
          outcome: "A web application that identifies the optimal food crops for each field and predicts crop yields using the Random Forest algorithm.",
          stack: ["Larafile", "Laragon", "Random Florest", "Machine learning"],
          image: "/projects/smartagri.png",
          links: {
            github: "https://github.com/REDACTED",
          },
        },
        {
          id: "sultanfarm-internship",
          title: "Sheep Inveestment & Realtime Monitoring System",
          category: "Internship Website, Mobile & IoT",
          tagline: "Transparant Livestock Investment & Monitoring",
          description: " Matching Fund agritech collaboration connecting investors with local sheep farmers via Sharia profit-sharing. Features a digital investment portal integrated with IoT sensors to monitor livestock weight, health, and barn conditions in real time.",
          outcome: "Launched a live investor dashboard with real-time livestock telemetry and automated Sharia financial reporting, boosting investor transparency and commercializing academic IoT research.",
          stack: [ "React/Next.js", "Laravel/Node.js", "PostgreSQL", "MQTT", "WebSockets", "ESP32 (IoT)", "Payment Gateway API" ],
          image: "/projects/sultanfarm.png",
          links: {
            github: "https://github.com/REDACTED",
          },
        },
        {
          id: "porto-freelance",
          title: "Film Editor & Post-Production Portfolio",
          category: "Freelance Website",
          tagline: "Interactive Film & Video Editing Showcase with Direct WhatsApp Consultation",
          description: "A sleek, editorial style digital portfolio designed for Satrya Sabil W., a Jember based Digital Imaging Technician (DIT) and Video Editor. The site organizes two years of post-production work ranging from feature films and music videos to public service announcements into a clean, scannable grid while funneling potential clients directly into a custom project consultation flow.",
          outcome: "Structured Project Showcase, Streamlined Lead Generation and Credibility & Social Proof.",
          stack: [ "React/Next.js", "Custom CSS", "WhatsApp Click-to-Chat API", "Vercel"],
          image: "/projects/porto.png",
          links: {
            github: "https://github.com/REDACTED",
          },
        },
      ],
    },
    experience: {
      sectionTitle: "Journey Roadmap.",
      sectionSubtitle: "Professional milestones in software engineering and automated intelligence.",
      currentRoleBadge: "Current Role",
      ongoingBadge: "Present",
      expandDetail: "+ Details",
      collapseDetail: "- Less",
      items: [
        {
          id: "sultan-farm",
          period: "September 2023 – December 2023",
          isCurrent: false,
          role: "Computer Vision & Edge AI Engineer",
          company: "CV Sultan Farm MSIB",
          location: "Jember, Indonesia",
          description: "Designed and deployed a 24/7 computer vision system using Python, YOLOv8, and Raspberry Pi 5 to automate real-time livestock counting.",
        },
        {
          id: "intern-datains",
          period: "August 2024 – January 2025",
          isCurrent: false,
          role: "AI & Web Developer",
          company: "PT DataIns X BRIN",
          location: "Yogyakarta, Indonesia",
          description: "Built an interactive crop planning web platform, integrated multi-source weather and geospatial data, and deployed machine learning models for optimal land commodity prediction.",
        },
        {
          id: "remote-studyo",
          period: "December 2024 – August 2025",
          isCurrent: false,
          role: "Mobile Developer Intern",
          company: "Studyo.io",
          location: "London, United Kingdom (Remote)",
          description: "Developed gameplay mechanics and interactive mathematical geometry UI, built a custom 2D physics and trajectory calculation engine in pure Dart, restructured application state management, and prepared enterprise closed-beta releases.",
        },
        {
          id: "freelance-sariwangi",
          period: "February 2026 – April 2026",
          isCurrent: false,
          role: "Collaborative Asset & Inventory Management System",
          company: "Sari Wangi Parfume",
          location: "Jember, Indonesia",
          description: "Developed a cross-platform real-time inventory management system, cutting stock verification time by 50%, and designed automated low-stock alerts and supplier purchase order workflows.",
        },
        {
          id: "freelance-asliwangi",
          period: "June 2026 – August 2026",
          isCurrent: false,
          role: "Mobile POS Cashier Application",
          company: "Asli Wangi Parfume",
          location: "Jember, Indonesia",
          description: "Engineered an end-to-end mobile point-of-sale (POS) cashier application using Flutter and Supabase, implemented dual payment processing (Cash & QRIS) with automated webhooks, and integrated Bluetooth thermal printer connectivity via the ESC/POS protocol.",
        },
        {
          id: "polije-grad",
          period: "2021 — 2026",
          isCurrent: false,
          role: "Bachelor of Applied Science in Informatics Engineering",
          company: "State Polytechnic of Jember (POLIJE)",
          location: "Jember, Indonesia",
          description: "Focused final thesis research on software architecture, distributed data synchronization systems, and real-time computer vision models.",
        },
        {
          id: "porto-freelance",
          period: "October 2026 – November 2026",
          isCurrent: false,
          role: "Freelance Website",
          company: "Personal Branding",
          location: "Jember, Indonesia",
          description: "A sleek, editorial-style digital portfolio designed for a Jember-based Digital Imaging Technician (DIT) and Video Editor. The site organizes two years of post-production work—ranging from feature films and music videos to public service announcements—into a scannable grid while funneling prospective clients into a tailored project consultation flow.",
        },
        {
          id: "makanlai-freelance",
          period: "September 2026 – Present",
          isCurrent: true,
          role: "Freelance Website",
          company: "MakanLai by Rafla",
          location: "Yogyakarta, Indonesia",
          description: "A culinary website for MakanLai by Rafla that brings authentic Minangkabau flavors straight to customers' doorsteps. The platform showcases signature menus and streamlines direct food ordering via the WhatsApp Click-to-Chat API.",
        },
      ],
    },
    contact: {
      sectionTitle: "Let's Connect.",
      sectionSubtitle: "Open for high-impact software engineering challenges, AI systems integration, or freelance consulting.",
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
      identitySubtitle: "Full Stack Developer & Ai Engineer.",
      exploreTitle: "Explore",
      contactTitle: "Channels",
      finaleText: "See you around.",
      backToTop: "Back to Top",
      crowdLabel: "Crowd Playground",
      crowdSubtext: "Move cursor across the canvas to interact with dynamic human sprites.",
      copyright: "© 2026 Dwi Nafis Mahardika. All rights reserved.",
    },
    aiAssistant: {
      badge: "Porto AI",
      title: "Ask About Dika",
      subtitle: "Click a quick question below or ask anything:",
      placeholder: "Ask about skills, projects, or background...",
      disclaimer: "Instant answers verified directly from Dika's engineering portfolio.",
      suggestedLabel: "Quick Questions",
      welcomeMessage: "Hi there! I am Dika's interactive portfolio assistant. What would you like to know about his engineering skills, projects, or background?",
      presets: [
        {
          id: "tech-stack",
          label: "What is Dika's main tech stack?",
          query: "What is Dika's primary tech stack and core engineering competencies?",
          answer: "Dika's engineering stack centers around three disciplines:\n1. **Mobile & Frontend:** Flutter & Dart (BLoC/Riverpod), React, TypeScript, Tailwind CSS, Electron.\n2. **AI & Vision:** Python, PyTorch, YOLOv8 (Edge Detection & Realtime Concurrency), OpenCV, Pandas.\n3. **Backend & Cloud:** FastAPI, Laravel (PHP), PostgreSQL, SQLite, Docker.",
        },
        {
          id: "experience",
          label: "Experience at BPS & POLIJE?",
          query: "Tell me about Dika's current professional role and education background?",
          answer: "Dika is currently serving at **BPS (Statistics Indonesia) Jember** as Full Stack Engineer & Data Specialist, orchestrating automated data ingestion pipelines and analytics dashboards.\n\nHe holds a Bachelor of Applied Science in Informatics from **State Polytechnic of Jember (POLIJE)** with specialized focus on distributed systems and computer vision.",
        },
        {
          id: "top-projects",
          label: "Key featured projects?",
          query: "What are Dika's most impressive projects?",
          answer: "Highlights include:\n• **Asli Wangi POS Engine:** An offline-first multiplatform POS system with atomic SQLite queuing and zero-conflict sync.\n• **Industrial Defect Inspector:** A 60 FPS real-time manufacturing anomaly detector powered by quantized YOLOv8 models running on edge mini-PCs.",
        },
        {
          id: "contact-how",
          label: "How to hire or contact Dika?",
          query: "How can I get in touch with Dika for job opportunities or projects?",
          answer: "You can reach Dika directly via:\n• **Email:** REDACTED@example.com\n• **WhatsApp:** https://wa.me/REDACTED\n• **LinkedIn:** https://linkedin.com/in/REDACTED/\n• Or drop a message in the Contact section below.",
        },
      ],
      fallbackAnswer: "Thanks for reaching out! Dika Nafis is a Software Engineer specializing in Flutter, React, FastAPI/Laravel, and Edge Computer Vision (YOLOv8). For inquiries or contract engagements, feel free to contact him directly on WhatsApp at +62 000 0000 0000 or email REDACTED@example.com.",
    },
  },
};
