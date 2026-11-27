/* ============ DATA ============
   Sesuaikan nama file dengan isi folder asset.
   Tambahkan foto atau video (.mp4) pada array "gallery". */
const DATA = {
  experience: [
    {
      cover: "asset/work/magang/magang2.jpeg",
      date: "September 2025 – Januari 2026",
      type: "Magang",
      title: "UI/UX Designer, IT Support & Pengelolaan Situs Web",
      org: "CV Sukses Sejati Computama (ELS.ID)",
      summary:
        "Pengalaman kerja profesional pertama: meninjau desain, mengelola situs web, dan mempelajari SEO.",
      desc: [
        "Meninjau situs web perusahaan dan situs kompetitor, lalu memberikan usulan perbaikan UI/UX.",
        "Memperbarui halaman dan konten situs menggunakan WordPress dan cPanel.",
        "Mempelajari riset kata kunci serta menulis artikel yang ramah SEO.",
        "Memeriksa permasalahan SEO dan backlink menggunakan Semrush.",
        "Membantu pemasangan CCTV, pencatatan inventaris, troubleshooting, dan dokumentasi.",
      ],
      skills: [
        "UI/UX",
        "WordPress",
        "Troubleshooting",
        "Website Management",
        "Keywords Research",
        "Figma",
        "cPanel",
        "SEO",
        "Semrush",
        "Canva",
        "Kerja Sama Tim",
        "Adaptabilitas",
        "Pemecahan Masalah & Berpikir Analitis",
        "Manajemen Waktu",
      ],
      gallery: [
        "asset/work/magang/magang1.jpeg",
        "asset/work/magang/magang3.jpg",
        "asset/work/magang/magang4.jpg",
        "asset/work/magang/magang6.jpg",
        "asset/work/magang/magang5.jpg",
        "asset/work/magang/Home.png",
        "asset/work/magang/redesign.png",
        "asset/work/magang/wireframe.png",
      ],
    },
    {
      cover: "asset/work/kkl/20250902_162020.jpg",
      date: "Agustus 2025",
      type: "Kerja Kuliah Lapangan",
      title: "Content Creator",
      org: "Laziza Bakery & Cake",
      summary:
        "Membantu usaha roti lokal memperluas jangkauan di Instagram dan TikTok.",
      desc: [
        "Mengelola Instagram dan TikTok untuk memperluas jangkauan audiens bakery.",
        "Menyusun ide konten dan jadwal unggahan berdasarkan tren.",
        "Membuat caption, desain grafis, foto, dan video.",
        "Mengevaluasi performa setiap unggahan sebagai bahan pembelajaran.",
      ],
      skills: [
        "Manajemen Media Sosial",
        "CapCut",
        "Desain Grafis",
        "Copywriting",
        "Canva",
        "Perencanaan Konten",
        "Riset Tren",
        "Fotografi dan Videografi",
        "Kerja Sama Tim",
        "Manajemen waktu",
        "Kreativitas & Ketelitian",
        "Komunikasi",
      ],
      gallery: [
        "asset/work/kkl/kkl1.jpg",
        "asset/work/kkl/20250902_162422.jpg",
        "asset/work/kkl/kkl2.mp4",
        "asset/work/kkl/lv_0_20250827103938.mp4",
        "asset/work/kkl/lv_0_20250904082634.mp4",
      ],
    },
    {
      cover: "asset/work/iot/iot3.jpg",
      date: "Juli 2025",
      type: "Proyek Akademik",
      title: "IoT Developer & Analisis Kelayakan",
      org: "Universitas Putra Bangsa",
      summary:
        "Mengembangkan prototipe sistem keamanan gerbang perumahan berbasis IoT dengan teknologi RFID yang memperoleh nilai kelayakan 90/100.",
      desc: [
        "Merancang dan mengembangkan prototipe gerbang keamanan pintar untuk perumahan berbasis Internet of Things (IoT) menggunakan ESP32, RFID, sensor ultrasonik, motor servo, dan buzzer.",
        "Melakukan pengujian serta analisis kelayakan perangkat keras dan perangkat lunak untuk memastikan sistem berfungsi sesuai kebutuhan dan skenario penggunaan.",
        "Mempresentasikan hasil pengembangan dan pengujian proyek di hadapan dewan penguji serta memperoleh nilai kelayakan 90/100.",
      ],
      skills: [
        "ESP32",
        "IoT",
        "Analisis Kelayakan",
        "Pengujian Sistem",
        "RFID",
        "Pemecahan Masalah & Berpikir Kritis",
        "Kerja Sama Tim",
        "Manajemen Waktu",
        "Ketelitian",
      ],
      gallery: [
        "asset/work/iot/iot.jpg",
        "asset/work/iot/iot1.jpg",
        "asset/work/iot/iot2.jpg",
        "asset/work/iot/iot4.jpg",
        "asset/work/iot/iot5.jpg",
        "asset/work/iot/2.jpg",
        "asset/work/iot/3.jpg",
      ],
    },
    {
      cover: "asset/work/msib/pt2.png",
      date: "September – Desember 2024",
      type: "MSIB Studi Independen Bersertifikat Batch 7",
      title: "UI/UX Designer & Web Development",
      org: "PT Orbit Venture Indonesia",
      summary:
        "Mempelajari dan menerapkan proses perancangan UI/UX berbasis kebutuhan pengguna menggunakan Figma.",
      desc: [
        "Mempelajari dan menerapkan proses riset pengguna untuk mengidentifikasi kebutuhan, permasalahan, serta pengalaman pengguna.",
        "Merancang user flow, wireframe, dan prototipe antarmuka menggunakan Figma dengan menerapkan prinsip UI/UX Design dan Design Thinking.",
        "Berkolaborasi dalam tim untuk mengembangkan proyek akhir berbasis kecerdasan buatan (AI), mulai dari identifikasi kebutuhan hingga perancangan solusi digital.",
      ],
      skills: [
        "Figma",
        "Riset Pengguna",
        "Wireframing",
        "Prototyping",
        "Design Thinking",
        "Pemecahan Masalah & Berpikir Kritis",
        "Manajemen Waktu",
        "Kerja Sama Tim",
      ],
      gallery: [
        "asset/work/msib/presentasi.png",
        "asset/work/msib/festivsl.jpg",
        "asset/work/msib/pt3.png",
        "asset/work/msib/pt4.jpg",
      ],
    },
    {
      cover: "asset/work/kpps/kpps.jpg",
      date: "Januari – Februari 2024",
      type: "Panitia Penyelenggara",
      title: "KPPS 4",
      org: "Komisi Pemilihan Umum Republik Indonesia (KPU RI)",
      summary:
        "Mendukung kelancaran penyelenggaraan dan pelayanan pemilih di TPS setempat.",
      desc: [
        "Memverifikasi identitas pemilih berdasarkan Daftar Pemilih Tetap (DPT) sebelum memberikan kesempatan untuk menggunakan hak pilih.",
        "Mencatat kehadiran pemilih serta memastikan administrasi pemungutan suara berjalan dengan tertib.",
        "Mengatur alur antrean dan memberikan arahan kepada pemilih terkait prosedur pemungutan suara.",
        "Membantu proses penghitungan suara serta melakukan input dan rekapitulasi hasil pemungutan suara melalui aplikasi SIREKAP.",
      ],
      skills: [
        "Entri Data",
        "Pengelolaan Data",
        "Komunikasi",
        "Ketelitian",
        "Kerja Sama Tim",
        "Tanggung Jawab",
      ],
      gallery: [
        "asset/work/kpps/kpps1.jpg",
        "asset/work/kpps/kpps2.jpg",
        "asset/work/kpps/kpps3.jpg",
        "asset/work/kpps/kpps.jpg",
      ],
    },
  ],

  projects: [
    {
      cover: "asset/projek/redesign/redesign.png",
      date: "Skripsi",
      type: "UI/UX Designer",
      title: "Redesign Website EXA Distribusi",
      org: "Universitas Putra Bangsa",
      summary:
        "Memberikan tampilan baru yang lebih mudah digunakan pada situs web distributor.",
      desc: [
        "Melakukan redesign website EXA Distribusi untuk meningkatkan kemudahan navigasi, struktur informasi, dan pengalaman pengguna berdasarkan hasil observasi, wawancara, dan evaluasi usability",
      ],
      skills: [
        "Desain UI/UX",
        "Riset Pengguna",
        "Figma",
        "Design Thinking",
        "Prototyping",
        "Wireframing",
        "SUS",
        "SPSS",
      ],
      gallery: [
        "asset/projek/redesign/Home.png",
        "asset/projek/redesign/Produk.png",
        "asset/projek/redesign/Produk-1.png",
        "asset/projek/redesign/Produk-2.png",
        "asset/projek/redesign/Produk-3.png",
        "asset/projek/redesign/Produk-4.png",
        "asset/projek/redesign/Tentang Kami.png",
        "asset/projek/redesign/Mitra Brand.png",
        "asset/projek/redesign/Hubungi Kami.png",
        "asset/projek/redesign/wireframe.png",
      ],
    },
    {
      cover: "asset/projek/pharmafusihon/1.png",
      date: "MSIB Studi Independen Bersertifikat Batch 7",
      type: "UI/UX Designer",
      title: "PharmaFusion AI",
      org: "PT Orbit Venture Indonesia",
      summary:
        "Konsep dashboard yang membantu dokter, apoteker, dan pasien dalam rekomendasi obat.",
      desc: [
        "Konsep dashboard yang menggabungkan data pasien dan rekomendasi obat agar mudah digunakan oleh dokter, apoteker, dan pasien.",
      ],
      skills: [
        "Desain UI/UX",
        "Riset Pengguna",
        "Figma",
        "UI Design",
        "Design Thinking",
        "User Flow",
      ],
      gallery: [
        "asset/projek/pharmafusihon/2.png",
        "asset/projek/pharmafusihon/3.png",
        "asset/projek/pharmafusihon/4.jpg",
        "asset/projek/pharmafusihon/5.jpg",
        "asset/projek/pharmafusihon/6.jpg",
        "asset/projek/pharmafusihon/7.png",
        "asset/projek/pharmafusihon/8.png",
        "asset/projek/pharmafusihon/9.png",
        "asset/projek/pharmafusihon/10.png",
      ],
    },
    {
      cover: "asset/projek/ityukk/ityukk3.png",
      date: "Aplikasi Pembelajaran Web",
      type: "UI/UX Designer & Frontend Developer",
      title: "ITYUKK",
      org: "Universitas Putra Bangsa",
      summary: "Aplikasi Media Pembelajaran Berbasis Web.",
      desc: [
        "ITYUKK merupakan aplikasi e-learning berbasis website yang dirancang untuk mendukung fleksibilitas dan kemandirian belajar mahasiswa melalui akses materi dan kuis interaktif",
      ],
      skills: [
        "Figma",
        "HTML",
        "CSS",
        "PHP",
        "MySQL",
        "XAMPP",
        "Canva",
        "Frontend Developer",
        "UI/UX Design",
      ],
      gallery: [
        "asset/projek/ityukk/ityukk.jpg",
        "asset/projek/ityukk/ityukk2.jpg",
        "asset/projek/ityukk/ityukk3.png",
        "asset/projek/ityukk/ityukk4.png",
        "asset/projek/ityukk/ityukk5.png",
        "asset/projek/ityukk/ityukk6.png",
        "asset/projek/ityukk/ityukk7.png",
        "asset/projek/ityukk/ityukk8.png",
        "asset/projek/ityukk/ityukk9.png",
        "asset/projek/ityukk/ityukk10.png",
      ],
    },
    {
      cover: "asset/projek/pkm/pkm2.jpg",
      date: "PKM-Iptek",
      type: "Pengembangan Produk",
      title: "Program Kreativitas Mahasiswa (PKM)",
      org: "Universitas Putra Bangsa",
      summary:
        "Peningkatan Daya Saing UMKM Gerabah Gebangsari Melalui Pemanfaatan Konten Digital Kreatif",
      desc: [
        "Program Kreativitas Mahasiswa (PKM) Penerapan IPTEK dengan judul Peningkatan Daya Saing UMKM Gerabah Gebangsari Melalui Pemanfaatan Konten Digital Kreatif merupakan program pemberdayaan UMKM kerajinan gerabah di Desa Gebangsari. Kegiatan ini berfokus pada pelatihan pembuatan konten digital kreatif dan penerapan strategi pemasaran online untuk memperluas jangkauan pasar serta meningkatkan daya saing produk di era digital.",
      ],
      skills: [
        "Pengembangan Produk",
        "Dokumentasi",
        "Penyusunan Laporan",
        "Kerja Sama Tim",
      ],
      gallery: [
        "asset/projek/pkm/pkm.png",
        "asset/projek/pkm/pkm1.jpg",
        "asset/projek/pkm/pkm2.jpg",
      ],
    },
    {
      cover: "asset/projek/kwu/brosur.png",
      date: "UKM Kewirausahaan",
      type: "Desain Grafis & Media Sosial",
      title: "Divisi Media Informasi",
      org: "Universitas Kewirausahaan",
      summary:
        "Membuat materi promosi dan konten media sosial untuk kegiatan UKM Kewirausahaan.",
      desc: [
        "Merancang berbagai kebutuhan publikasi visual, seperti pamflet, sampul proposal, serta konten Instagram berupa feed dan story.",
        "Berkoordinasi dengan tim dalam mengembangkan desain dan menjaga konsistensi identitas visual organisasi.",
        "Menyusun dokumentasi dan laporan kerja divisi sebagai bentuk evaluasi dan pertanggungjawaban kegiatan.",
      ],
      skills: ["Desain Grafis", "Canva", "CapCut", "Manajemen Media Sosial"],
      gallery: [
        "asset/projek/kwu/pamflet.png",
        "asset/projek/kwu/pigura.png",
        "asset/projek/kwu/sampul proposal.jpg",
        "asset/projek/kwu/feed ig.png",
        "asset/projek/kwu/feed ig1.png",
        "asset/projek/kwu/feed ig2.png",
        "asset/projek/kwu/story ig.jpg",
        "asset/projek/kwu/story ig1.png",
        "asset/projek/kwu/story ig3.png",
        "asset/projek/kwu/story ig4.png",
        "asset/projek/kwu/storyig2.png",
      ],
    },
  ],

  organization: [
    {
      cover: "asset/organisasi/kwu8.jpg",
      isLogo: true,
      date: "September 2022 – November 2024",
      type: "UKM Kewirausahaan",
      title: "Koordinator Divisi Media Informasi",
      org: "UKM Kewirausahaan",
      summary:
        "Mengoordinasikan tim dalam pembuatan desain publikasi, dokumentasi kegiatan, dan pengelolaan media sosial organisasi.",
      desc: [
        "Mengelola media sosial organisasi, termasuk merencanakan dan mengatur publikasi konten.",
        "Merancang lebih dari 50 poster dan visual menggunakan Canva, Lightroom, dan Snapseed.",
        "Mengembangkan konten visual yang berkontribusi meningkatkan interaksi media sosial hingga 80%.",
        "Mengambil foto dan video kegiatan serta mengoordinasikan tim yang terdiri dari empat anggota dalam pelaksanaan tugas divisi.",
      ],
      skills: [
        "Canva",
        "CapCut",
        "Lightroom",
        "Manajemen Media Sosial",
        "Copywriting",
        "Penyuntingan",
        "Desain Grafis",
        "Pembuatan Konten",
        "Kepemimpinan",
        "Kerja Sama Tim",
        "Pemecahan Masalah",
        "Komunikasi",
        "Manajemen Waktu",
      ],
      gallery: [
        "asset/organisasi/kwu.jpg",
        "asset/organisasi/kwu1.jpg",
        "asset/organisasi/kwu2.jpg",
        "asset/organisasi/kwu3.jpg",
        "asset/organisasi/kwu4.jpg",
        "asset/organisasi/kwu5.jpg",
        "asset/organisasi/kwu6.jpg",
        "asset/organisasi/kwu7.jpg",
      ],
    },
    {
      cover: "asset/organisasi/ec1.jpg",
      isLogo: true,
      date: "September 2022 – September 2023",
      type: "UKM English Club",
      title: "Anggota Aktif",
      org: "UKM English Club",
      summary: "Melatih kemampuan bahasa Inggris dan memperluas pertemanan.",
      desc: [
        "Mengikuti kegiatan KIK dan pertemuan rutin setiap hari Jumat.",
        "Mengembangkan kemampuan komunikasi, kepercayaan diri dalam berbicara di depan umum, serta kerja sama melalui kegiatan diskusi dan interaksi kelompok.",
      ],
      skills: [
        "Komunikasi",
        "Kerja Sama Tim",
        "Public Speaking",
        "Adaptabilitas",
      ],
      gallery: ["asset/organisasi/ec1.jpg", "asset/organisasi/ec.jpg"],
    },
    {
      cover: "asset/organisasi/karangtaruna.jpg",
      isLogo: true,
      date: "Agustus 2022 – September 2025",
      type: "Organisasi Kemasyarakatan",
      title: "Bendahara",
      org: "Karang Taruna Desa Tanuharjo",
      summary:
        "Mengelola administrasi keuangan dan pencatatan kas organisasi secara teratur dan transparan.",
      desc: [
        "Mencatat dan mengelola seluruh transaksi pemasukan serta pengeluaran keuangan organisasi secara teratur.",
        "Menyusun laporan keuangan berkala, mengelola iuran anggota, dan mengatur anggaran kegiatan organisasi.",
        "Memastikan penggunaan dana sesuai dengan kesepakatan bersama serta menjaga transparansi dan akuntabilitas keuangan.",
      ],
      skills: [
        "Administrasi",
        "Entri Data",
        "Pencatatan Arsip",
        "Akuntabilitas",
        "Ketelitian & Tanggung Jawab",
        "Kerja Sama & Pemecahan Masalah",
      ],
      gallery: [
        "asset/organisasi/karangtaruna1.jpg",
        "asset/organisasi/karangtaruna2.jpg",
        "asset/organisasi/karangtaruna3.jpg",
        "asset/organisasi/karangtaruna4.jpg",
      ],
    },
  ],

  certificates: [
    {
      title: "Sertifikat BNSP Digital Marketing",
      issuer: "Digital Marketing Berbasis Kecerdasan Buatan",
      file: "bnsp.jpg",
    },
    {
      title: "Sertifikat Digital Marketing Berbasis AI",
      issuer: "Asosiasi Digital Marketing Indonesia",
      file: "digimind.jpg",
    },
    {
      title: "Sertifikat Program Studi Independen Batch 7",
      issuer: "Kampus Merdeka",
      file: "msib si1.jpg",
    },
    {
      title: "Sertifikat Partisipasi",
      issuer: "Kampus Merdeka",
      file: "msib si.jpg",
    },
    {
      title: "Juara 3 Lomba Menulis Cerpen Nasional",
      issuer: "Fiksindo",
      file: "juara3.png",
    },
    {
      title: "Sertifikat Kelas Singkat UI/UX",
      issuer: "MySkill",
      file: "uiux.jpg",
    },
    { title: "Bootcamp IoT", issuer: "Edspert.id", file: "iot.jpg" },
    { title: "Bootcamp IoT", issuer: "Edspert.id", file: "bootcamp.jpg" },
    {
      title: "Sertifikat Magang",
      issuer: "ELS.ID",
      file: "sertifikat magang.jpeg",
    },
    {
      title: "Sertifikat Peserta Codex Expo",
      issuer: "Ilmu Komputer",
      file: "expo.jpg",
    },
    {
      title: "Sertifikat Peserta PKM Internal",
      issuer: "Universitas Putra Bangsa",
      file: "pkm.jpg",
    },
    {
      title: "Sertifikat Facing Career Challenges",
      issuer: "PT Orbit Future Academy",
      file: "sertifikat msib si.jpg",
    },
    {
      title: "Sertifikat Kepemimpinan Divisi Media Informasi",
      issuer: "UKM Kewirausahaan",
      file: "ketua.png",
    },
    {
      title: "Sertifikat Seminar Klub Kewirausahaan",
      issuer: "UKM Kewirausahaan",
      file: "seminar.png",
    },
    {
      title: "Sertifikat Workshop Klub Kewirausahaan",
      issuer: "UKM Kewirausahaan",
      file: "workshop.png",
    },
    {
      title: "Sertifikat Webinar Nasional",
      issuer: "Universitas Putra Bangsa",
      file: "webinar nasional.jpg",
    },
    {
      title: "Sertifikat Projek Microsoft Excel",
      issuer: "Coursera",
      file: "Coursera.jpg",
    },
    {
      title: "Sertifikat Pelatihan Keterampilan",
      issuer: "PT Orbit Future Academy",
      file: "c1.jpg",
    },
    {
      title: "Sertifikat Pelatihan Keterampilan",
      issuer: "PT Orbit Future Academy",
      file: "c2.jpg",
    },
    {
      title: "Sertifikat Pelatihan Keterampilan",
      issuer: "PT Orbit Future Academy",
      file: "c3.jpg",
    },
    {
      title: "Sertifikat Pelatihan Keterampilan",
      issuer: "PT Orbit Future Academy",
      file: "c4.jpg",
    },
    {
      title: "Sertifikat Pelatihan Keterampilan",
      issuer: "PT Orbit Future Academy",
      file: "c5.jpg",
    },
    {
      title: "Sertifikat Pelatihan Keterampilan",
      issuer: "PT Orbit Future Academy",
      file: "c6.jpg",
    },
    {
      title: "Sertifikat Pelatihan Keterampilan",
      issuer: "PT Orbit Future Academy",
      file: "c7.jpg",
    },
  ],
};

document.addEventListener("DOMContentLoaded", () => {
  const $ = (id) => document.getElementById(id);
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const isVideo = (src) => /\.(mp4|webm|mov|m4v|ogg)$/i.test(src);
  // Menghilangkan garis miring ganda dan mengubah spasi menjadi format URL
  const fileUrl = (src) => encodeURI(src.replace(/\/{2,}/g, "/"));

  /* ---------- Render kartu ---------- */
  const renderCards = (key) => {
    const grid = $(`${key}-grid`);
    if (!grid) return;

    DATA[key].forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "card";
      card.dataset.reveal = "";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Lihat detail: ${item.title}`);
      card.innerHTML = `
        <div class="card-cover${item.isLogo ? " logo" : ""}">
          <img src="${fileUrl(item.cover)}" alt="" loading="lazy" />
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span class="pill">${item.type}</span>
            <span class="date">${item.date}</span>
          </div>
          <h3>${item.title}</h3>
          <h4>${item.org}</h4>
          <p class="summary">${item.summary}</p>
          <div class="tags">${item.skills
            .slice(0, 3)
            .map((s) => `<span>${s}</span>`)
            .join("")}</div>
          <div class="card-foot">
            <span></span>
            <span class="arrow-btn"><i class="fa-solid fa-arrow-right"></i></span>
          </div>
        </div>`;

      const img = card.querySelector("img");
      img.addEventListener("error", () => {
        const fallback = document.createElement("div");
        fallback.className = "cover-fallback";
        fallback.textContent = (item.org || "?").trim().charAt(0).toUpperCase();
        img.replaceWith(fallback);
      });

      card.addEventListener("click", () => openModal(key, index));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(key, index);
        }
      });
      grid.appendChild(card);
    });
  };

  const renderCertificates = () => {
    const grid = $("certificates-grid");
    if (!grid) return;
    DATA.certificates.forEach((c) => {
      const path = fileUrl(`asset/sertifikat/${c.file}`);
      const el = document.createElement("article");
      el.className = "cert";
      el.dataset.reveal = "";
      el.innerHTML = `
        <a class="cert-img" href="${path}" target="_blank" rel="noopener">
          <img src="${path}" alt="${c.title}" loading="lazy" />
        </a>
        <div class="cert-info">
          <h3>${c.title}</h3>
          <p>${c.issuer}</p>
        </div>`;
      grid.appendChild(el);
    });
  };

  renderCards("experience");
  renderCards("projects");
  renderCards("organization");
  renderCertificates();

  /* ---------- Modal galeri ---------- */
  const modal = $("detail-modal");
  const gMain = $("gallery-main");
  const gImg = $("gallery-image");
  const gThumbs = $("gallery-thumbs");
  const gPrev = $("gallery-prev");
  const gNext = $("gallery-next");

  const gVideo = document.createElement("video");
  gVideo.controls = true;
  gVideo.playsInline = true;
  gVideo.preload = "metadata";
  gVideo.hidden = true;
  gMain.insertBefore(gVideo, gImg);

  let photos = [];
  let current = 0;
  let lastFocus = null;
  let touchStartX = null;

  const stopVideo = () => {
    gVideo.pause();
    gVideo.removeAttribute("src");
    gVideo.load();
  };

  const showMedia = (i) => {
    current = (i + photos.length) % photos.length;
    const src = fileUrl(photos[current]);
    const video = isVideo(src);

    stopVideo();
    gImg.hidden = video;
    gVideo.hidden = !video;
    if (video) {
      gVideo.src = src;
    } else {
      gImg.src = src;
    }

    gThumbs
      .querySelectorAll("button")
      .forEach((b, n) => b.classList.toggle("active", n === current));
  };

  const openModal = (key, index) => {
    const item = DATA[key][index];
    photos = item.gallery && item.gallery.length ? item.gallery : [item.cover];

    $("modal-date").textContent = `${item.date} · ${item.type}`;
    $("modal-title").textContent = item.title;
    $("modal-sub").textContent = item.org;
    $("modal-desc").innerHTML =
      item.desc.length > 1
        ? `<ul>${item.desc.map((d) => `<li>${d}</li>`).join("")}</ul>`
        : `<p>${item.desc[0]}</p>`;
    $("modal-skills").innerHTML = item.skills
      .map((s) => `<span>${s}</span>`)
      .join("");

    gThumbs.innerHTML = "";
    photos.forEach((src, n) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", `Media ${n + 1}`);
      b.innerHTML = isVideo(src)
        ? '<span class="thumb-video"><i class="fa-solid fa-play"></i></span>'
        : `<img src="${fileUrl(src)}" alt="" loading="lazy" />`;
      b.addEventListener("click", () => showMedia(n));
      gThumbs.appendChild(b);
    });

    const multi = photos.length > 1;
    gPrev.hidden = !multi;
    gNext.hidden = !multi;
    gThumbs.hidden = !multi;
    gImg.alt = item.title;
    showMedia(0);

    lastFocus = document.activeElement;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");
    modal.querySelector(".modal-close").focus();
  };

  const closeModal = () => {
    stopVideo();
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
    if (lastFocus) lastFocus.focus();
  };

  modal
    .querySelectorAll("[data-close]")
    .forEach((el) => el.addEventListener("click", closeModal));
  gPrev.addEventListener("click", () => showMedia(current - 1));
  gNext.addEventListener("click", () => showMedia(current + 1));

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") showMedia(current - 1);
    if (e.key === "ArrowRight") showMedia(current + 1);
  });

  // Geser layar di perangkat sentuh
  gMain.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.touches[0].clientX;
    },
    { passive: true },
  );
  gMain.addEventListener(
    "touchend",
    (e) => {
      if (touchStartX === null || photos.length < 2) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 50) showMedia(current + (dx < 0 ? 1 : -1));
      touchStartX = null;
    },
    { passive: true },
  );

  /* ---------- Animasi muncul saat di-scroll ---------- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  const showEl = (el) => el.classList.add("is-visible");

  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          showEl(entry.target);
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    revealEls.forEach((el, i) => {
      // Jeda bertahap untuk elemen yang muncul bersamaan
      el.style.setProperty("--delay", `${(i % 4) * 90}ms`);
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(showEl);
  }

  /* ---------- Header, progress bar & tombol kembali ke atas ---------- */
  const header = $("site-header");
  const progress = $("scroll-progress");
  const toTop = $("to-top");

  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle("scrolled", y > 40);
    toTop.classList.toggle("show", y > 600);
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Navigasi mobile ---------- */
  const menuToggle = $("menu-toggle");
  const primaryNav = $("primary-nav");

  const setMenu = (open) => {
    primaryNav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
      "aria-label",
      open ? "Tutup navigasi" : "Buka navigasi",
    );
    menuToggle.innerHTML = `<i class="fa-solid ${open ? "fa-xmark" : "fa-bars"}"></i>`;
  };

  menuToggle.addEventListener("click", () =>
    setMenu(!primaryNav.classList.contains("open")),
  );
  primaryNav
    .querySelectorAll("a")
    .forEach((a) => a.addEventListener("click", () => setMenu(false)));
  window.addEventListener("resize", () => {
    if (window.innerWidth > 850) setMenu(false);
  });

  /* ---------- Penanda menu aktif ---------- */
  const navLinks = document.querySelectorAll(".primary-nav a[href^='#']");
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) =>
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`,
          ),
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

  /* ---------- Efek mengetik ---------- */
  const typedEl = $("typing-text");
  const words = [
    "UI/UX Designer",
    "Frontend Developer",
    "IT Support",
    "Pengelolaan Situs Web",
    "Digital Marketing",
  ];

  if (typedEl) {
    if (reduceMotion) {
      typedEl.textContent = words[0];
    } else {
      let w = 0;
      let c = 0;
      let deleting = false;
      const tick = () => {
        const word = words[w];
        c += deleting ? -1 : 1;
        typedEl.textContent = word.slice(0, c);

        let delay = deleting ? 45 : 95;
        if (!deleting && c === word.length) {
          deleting = true;
          delay = 1600;
        } else if (deleting && c === 0) {
          deleting = false;
          w = (w + 1) % words.length;
          delay = 350;
        }
        setTimeout(tick, delay);
      };
      setTimeout(tick, 900);
    }
  }

  /* ---------- Angka IPK yang naik perlahan ---------- */
  const counter = document.querySelector(".counter");
  if (counter) {
    const target = parseFloat(counter.dataset.target);
    const fmt = (n) =>
      n.toLocaleString("id-ID", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });

    if (reduceMotion) {
      counter.textContent = fmt(target);
    } else {
      counter.textContent = fmt(0);
      setTimeout(() => {
        const start = performance.now();
        const duration = 1800;
        const step = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          counter.textContent = fmt(target * eased);
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }, 900);
    }
  }

  /* ---------- Efek kemiringan lembut pada foto hero (desktop) ---------- */
  const heroSection = $("beranda");
  const heroVisual = $("hero-visual");
  if (
    !reduceMotion &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  ) {
    heroSection.addEventListener("pointermove", (e) => {
      const r = heroVisual.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      heroVisual.style.setProperty("--ry", `${x * 10}deg`);
      heroVisual.style.setProperty("--rx", `${-y * 10}deg`);
    });
    heroSection.addEventListener("pointerleave", () => {
      heroVisual.style.setProperty("--ry", "0deg");
      heroVisual.style.setProperty("--rx", "0deg");
    });
  }

  $("year").textContent = new Date().getFullYear();
});
