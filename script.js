/* ============================================================================
   FILE 3 DARI 3: script.js
   Deskripsi : Mengatur fallback gambar SVG otomatis, render 11 sertifikat
               lomba Paskibra (pas1.jpg - pas11.jpg), filter kategori, modal
               pratinjau Bootstrap, fitur salin email, dan 2 bahasa (ID / EN).
   ============================================================================ */

// Variabel penyimpan bahasa yang sedang aktif ('id' = Indonesia, 'en' = Inggris)
let currentLang = 'id';

/* ----------------------------------------------------------------------------
   1. FUNGSI FALLBACK GAMBAR OTOMATIS (SVG DATA URI)
   Menampilkan ilustrasi rapi jika file foto lokal (.jpeg/.jpg) belum ada
   ---------------------------------------------------------------------------- */
function encodeSvg(svgString) {
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svgString.trim());
}

// Fallback untuk foto profil utama (pp.jpeg)
function handleProfileFallback(imgElement) {
  imgElement.onerror = null;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#343a40"/>
          <stop offset="100%" stop-color="#1f2328"/>
        </linearGradient>
      </defs>
      <rect width="500" height="500" fill="url(#g)"/>
      <circle cx="250" cy="195" r="78" fill="#495057" stroke="#ffffff" stroke-width="4" stroke-opacity="0.35"/>
      <path d="M125 430 C125 335, 375 335, 375 430" fill="#495057" stroke="#ffffff" stroke-width="4" stroke-opacity="0.35"/>
      <text x="250" y="212" font-family="sans-serif" font-size="54" font-weight="bold" fill="#ffffff" text-anchor="middle">ER</text>
      <rect x="135" y="445" width="230" height="32" rx="16" fill="#ffffff" fill-opacity="0.15"/>
      <text x="250" y="466" font-family="sans-serif" font-size="14" font-weight="bold" fill="#ffffff" text-anchor="middle">ELVARIA RIBKA</text>
    </svg>`;
  imgElement.src = encodeSvg(svg);
}

// Fallback untuk gambar projek (kasir.jpeg & database.jpeg)
function handleProjectFallback(imgElement, filename, label) {
  imgElement.onerror = null;
  const isKasir = filename.includes('kasir');
  const iconPath = isKasir
    ? '<rect x="260" y="130" width="280" height="170" rx="16" fill="none" stroke="#ffffff" stroke-width="6"/><line x1="260" y1="185" x2="540" y2="185" stroke="#ffffff" stroke-width="5"/><circle cx="315" cy="240" r="14" fill="#ffffff"/><circle cx="365" cy="240" r="14" fill="#ffffff"/><rect x="425" y="224" width="75" height="32" rx="6" fill="#ffffff"/>'
    : '<ellipse cx="400" cy="145" rx="115" ry="32" fill="none" stroke="#ffffff" stroke-width="6"/><path d="M285 145 v65 c0 18 230 18 230 0 v-65" fill="none" stroke="#ffffff" stroke-width="6"/><path d="M285 210 v65 c0 18 230 18 230 0 v-65" fill="none" stroke="#ffffff" stroke-width="6"/>';

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="#2b3035"/>
      <rect x="24" y="24" width="752" height="452" rx="20" fill="none" stroke="#ffffff" stroke-opacity="0.16" stroke-width="2" stroke-dasharray="10 8"/>
      ${iconPath}
      <text x="400" y="355" font-family="sans-serif" font-size="28" font-weight="bold" fill="#ffffff" text-anchor="middle">${label}</text>
      <text x="400" y="392" font-family="sans-serif" font-size="18" fill="#adb5bd" text-anchor="middle">ELVARIA RIBKA &bull; TJKT</text>
    </svg>`;
  imgElement.src = encodeSvg(svg);
}

// Fallback untuk gambar sertifikat (sertif.jpeg & pas1.jpg - pas11.jpg)
function handleCertFallback(imgElement, filename, titleText) {
  imgElement.onerror = null;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
      <rect width="600" height="450" fill="#f4f5f7"/>
      <rect x="22" y="22" width="556" height="406" rx="14" fill="#ffffff" stroke="#343a40" stroke-width="3"/>
      <rect x="34" y="34" width="532" height="382" rx="10" fill="none" stroke="#6c757d" stroke-width="1.5" stroke-dasharray="6 6"/>
      <circle cx="300" cy="145" r="42" fill="#25282e"/>
      <path d="M285 178 L275 225 L300 210 L325 225 L315 178" fill="#495057"/>
      <text x="300" y="153" font-family="sans-serif" font-size="24" font-weight="bold" fill="#ffffff" text-anchor="middle">&#9733;</text>
      <text x="300" y="275" font-family="sans-serif" font-size="22" font-weight="bold" fill="#25282e" text-anchor="middle">${titleText}</text>
      <rect x="205" y="298" width="190" height="30" rx="15" fill="#e9ecef"/>
      <text x="300" y="318" font-family="sans-serif" font-size="14" font-weight="bold" fill="#343a40" text-anchor="middle">SMKN 1 BLITAR</text>
    </svg>`;
  imgElement.src = encodeSvg(svg);
}

/* ----------------------------------------------------------------------------
   2. RENDER OTOMATIS 11 SERTIFIKAT LOMBA PASKIBRA (pas1.jpg - pas11.jpg)
   ---------------------------------------------------------------------------- */
function renderPaskibraCertificates() {
  const grid = document.getElementById('paskibra-grid');
  if (!grid) return;

  let html = '';
  // Perulangan dari nomor 1 sampai 11 sesuai jumlah sertifikat Paskibra
  for (let i = 1; i <= 11; i++) {
    const fileName = `pas${i}.jpg`;
    const title = currentLang === 'id'
      ? `Sertifikat Lomba Paskibra #${i}`
      : `Paskibra Competition Certificate #${i}`;
    const badgeText = currentLang === 'id' ? `Lomba #${i}` : `Comp #${i}`;
    const zoomText = currentLang === 'id' ? 'Perbesar' : 'Enlarge';

    html += `
      <div class="col">
        <div class="cert-card h-100 d-flex flex-column" onclick="openPaskibraModal(${i})">
          <div class="cert-thumb-box">
            <img
              src="${fileName}"
              alt="${title}"
              loading="lazy"
              onerror="handleCertFallback(this, '${fileName}', 'LOMBA PASKIBRA #${i}')"
            >
            <div class="cert-zoom-overlay">
              <span class="btn btn-light btn-sm rounded-pill fw-semibold px-3">
                <i class="bi bi-zoom-in me-1"></i> ${zoomText}
              </span>
            </div>
          </div>
          <div class="p-3 d-flex flex-column justify-content-between flex-grow-1">
            <div class="d-flex align-items-center justify-content-between mb-1">
              <span class="badge bg-dark text-white rounded-pill" style="font-size: 0.7rem;">${badgeText}</span>
            </div>
            <h4 class="h6 fw-bold text-dark mb-0 mt-1">${title}</h4>
          </div>
        </div>
      </div>
    `;
  }
  grid.innerHTML = html;
}

/* ----------------------------------------------------------------------------
   3. FILTER KATEGORI SERTIFIKAT (SEMUA / SERTIFIKAT UTAMA / LOMBA PASKIBRA)
   ---------------------------------------------------------------------------- */
function filterCertificates(category, btnElement) {
  // Mengubah status aktif pada tombol filter
  document.querySelectorAll('.cert-filter-btn').forEach(btn => btn.classList.remove('active'));
  btnElement.classList.add('active');

  const groupUtama = document.getElementById('cert-group-utama');
  const groupPaski = document.getElementById('cert-group-paskibra');

  // Menampilkan atau menyembunyikan kelompok sertifikat sesuai pilihan user
  if (category === 'all') {
    groupUtama.classList.remove('d-none');
    groupPaski.classList.remove('d-none');
  } else if (category === 'utama') {
    groupUtama.classList.remove('d-none');
    groupPaski.classList.add('d-none');
  } else if (category === 'paskibra') {
    groupUtama.classList.add('d-none');
    groupPaski.classList.remove('d-none');
  }
}

/* ----------------------------------------------------------------------------
   4. MODAL BOOTSTRAP UNTUK PRATINJAU SERTIFIKAT & DETAIL PROJEK
   ---------------------------------------------------------------------------- */
function getMainCertTitle() {
  return currentLang === 'id'
    ? 'Sertifikat Kompetensi & Penghargaan Utama'
    : 'Main Competency & Achievement Certificate';
}

function getMainCertDesc() {
  return currentLang === 'id'
    ? 'Dokumentasi sertifikat utama milik Elvaria Ribka (SMKN 1 Blitar — TJKT).'
    : 'Official main certificate documentation belonging to Elvaria Ribka (SMKN 1 Blitar — TJKT).';
}

// Membuka jendela modal untuk pratinjau sertifikat
function openCertModal(fileSrc, title, description) {
  const modalEl = document.getElementById('previewModal');
  const modalImg = document.getElementById('modalPreviewImage');
  const modalTitle = document.getElementById('previewModalLabel');
  const modalDesc = document.getElementById('modalPreviewDesc');

  modalTitle.textContent = title;
  modalDesc.textContent = description;
  modalImg.src = fileSrc;
  modalImg.onerror = function () {
    handleCertFallback(this, fileSrc, title.toUpperCase());
  };

  const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
  bsModal.show();
}

// Membuka modal khusus sertifikat lomba Paskibra ke-1 sampai ke-11
function openPaskibraModal(index) {
  const fileName = `pas${index}.jpg`;
  const title = currentLang === 'id'
    ? `Sertifikat Lomba Paskibra #${index}`
    : `Paskibra Competition Certificate #${index}`;
  const desc = currentLang === 'id'
    ? `Piagam penghargaan / sertifikat keikutsertaan perlombaan Paskibra ke-${index} oleh Elvaria Ribka.`
    : `Certificate of participation and achievement in Paskibra competition #${index} by Elvaria Ribka.`;
  openCertModal(fileName, title, desc);
}

// Membuka modal detail projek (Aplikasi Kasir atau Sistem Database)
function openProjectModal(type) {
  const modalEl = document.getElementById('previewModal');
  const modalImg = document.getElementById('modalPreviewImage');
  const modalTitle = document.getElementById('previewModalLabel');
  const modalDesc = document.getElementById('modalPreviewDesc');

  if (type === 'kasir') {
    modalTitle.textContent = currentLang === 'id'
      ? 'Detail Projek: Sistem Aplikasi Kasir'
      : 'Project Detail: Point of Sale (Cashier) System';
    modalDesc.textContent = currentLang === 'id'
      ? 'Sistem aplikasi kasir untuk mencatat transaksi penjualan, menghitung kembalian otomatis, memantau stok barang masuk & keluar, serta menyusun laporan penjualan secara terstruktur.'
      : 'A cashier application system designed to record sales transactions, calculate change automatically, track product inventory, and generate structured sales reports.';
    modalImg.src = 'kasir.jpeg';
    modalImg.onerror = function () {
      handleProjectFallback(this, 'kasir.jpeg', 'APLIKASI KASIR');
    };
  } else {
    modalTitle.textContent = currentLang === 'id'
      ? 'Detail Projek: Perancangan & Manajemen Database'
      : 'Project Detail: Database Design & Management';
    modalDesc.textContent = currentLang === 'id'
      ? 'Projek perancangan basis data relasional meliputi pembuatan Entity Relationship Diagram (ERD), normalisasi struktur tabel, manajemen relasi Primary & Foreign Key, serta query SQL untuk pengelolaan data.'
      : 'A relational database design project covering Entity Relationship Diagrams (ERD), table normalization, Primary & Foreign Key relationships, and SQL queries for structured data management.';
    modalImg.src = 'database.jpeg';
    modalImg.onerror = function () {
      handleProjectFallback(this, 'database.jpeg', 'SISTEM DATABASE');
    };
  }

  const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
  bsModal.show();
}

/* ----------------------------------------------------------------------------
   5. KAMUS & PENGALIH 2 BAHASA (INDONESIA [id] & ENGLISH [en])
   ---------------------------------------------------------------------------- */
const translations = {
  id: {
    nav_about: "Tentang Saya",
    nav_projects: "Projek",
    nav_skills: "Keahlian",
    nav_certs: "Sertifikat",
    nav_contact: "Kontak",

    hero_welcome: "Selamat Datang di Portofolio Saya",
    hero_subtitle: "Siswi SMKN 1 Blitar • Teknik Jaringan Komputer dan Telekomunikasi (TJKT) & Paskibra",
    hero_intro: "Menggabungkan ketelitian teknis di bidang infrastruktur jaringan dan pengembangan sistem informasi dengan kedisiplinan tinggi sebagai anggota Paskibra yang aktif berkompetisi.",
    hero_btn_projects: "Lihat Projek",
    hero_btn_contact: "Hubungi Saya",

    about_tag: "Profil Singkat",
    about_title: "Tentang Saya",
    about_heading: "Siswi SMKN 1 Blitar — Jurusan TJKT & Anggota Paskibra",
    about_p1: "Halo! Saya Elvaria Ribka, siswi aktif di SMKN 1 Blitar yang menempuh pendidikan pada kompetensi keahlian Teknik Jaringan Komputer dan Telekomunikasi (TJKT). Saya memiliki ketertarikan besar pada perancangan sistem database, pengelolaan perangkat lunak kasir, serta teknologi jaringan komputer.",
    about_p2: "Di luar kegiatan akademik, saya juga merupakan anggota Paskibra yang aktif berlatih dan telah banyak mengikuti berbagai perlombaan baris-berbaris maupun kompetisi Paskibra. Pengalaman ini membentuk karakter saya menjadi pribadi yang disiplin, tangguh, dan mampu bekerja sama secara solid dalam tim.",
    about_card1_title: "Akademik & Teknologi (TJKT)",
    about_card1_desc: "Mempelajari administrasi jaringan komputer, instalasi infrastruktur telekomunikasi, pengelolaan basis data relasional, serta pembuatan aplikasi kasir terstruktur.",
    about_card2_title: "Organisasi & Prestasi Paskibra",
    about_card2_sub: "Aktif Mengikuti Perlombaan",
    about_card2_desc: "Berpengalaman mengikuti berbagai kejuaraan dan perlombaan Paskibra tingkat sekolah hingga daerah, melatih kepemimpinan, fokus, dan ketahanan mental di bawah tekanan.",

    proj_tag: "Karya & Implementasi",
    proj_title: "Projek Saya",
    proj_subtitle: "Beberapa projek sistem informasi dan pengelolaan data yang telah saya kembangkan selama menempuh pendidikan di jurusan TJKT.",
    proj1_title: "Sistem Aplikasi Kasir",
    proj1_desc: "Aplikasi pencatatan transaksi penjualan barang secara cepat dan akurat. Dilengkapi fitur perhitungan total otomatis, manajemen stok produk, pencetakan struk pembayaran, serta rekap laporan transaksi harian.",
    proj2_title: "Perancangan & Manajemen Database",
    proj2_desc: "Perancangan struktur basis data relasional (ERD & Normalisasi tabel), pengelolaan data terstruktur menggunakan perintah SQL (CRUD & Relasi antar tabel), serta menjaga integritas dan keamanan penyimpanan data.",
    btn_detail: "Lihat Detail",

    skill_tag: "Kompetensi & Karakter",
    skill_title: "Keahlian Saya",
    skill_subtitle: "Kombinasi kemampuan teknis dari jurusan Teknik Jaringan Komputer dan Telekomunikasi serta karakter kepemimpinan dari kegiatan Paskibra.",
    skill_hard_title: "Keahlian Teknis (TJKT & IT)",
    skill_hard_sub: "Kompetensi Jurusan & Pengembangan Sistem",
    hs_1: "Administrasi & Konfigurasi Jaringan Komputer",
    hs_2: "Perancangan & Manajemen Database (SQL)",
    hs_3: "Pengembangan Sistem Aplikasi Kasir",
    hs_4: "Instalasi Infrastruktur & Perangkat Telekomunikasi",
    hs_5: "Troubleshooting Hardware & Software",

    skill_soft_title: "Soft Skills & Kepemimpinan",
    skill_soft_sub: "Dibentuk melalui Organisasi & Lomba Paskibra",
    ss_1: "Kedisiplinan Tinggi & Tanggung Jawab",
    ss_2: "Kerja Sama Tim & Kekompakan (Teamwork)",
    ss_3: "Kepemimpinan & Pengambilan Keputusan",
    ss_4: "Ketahanan Mental & Fokus dalam Kompetisi",
    ss_5: "Manajemen Waktu & Komunikasi Efektif",

    cert_tag: "Penghargaan & Pencapaian",
    cert_title: "Sertifikat & Prestasi",
    cert_subtitle: "Dokumentasi sertifikat kompetensi serta 11 sertifikat keikutsertaan dan prestasi perlombaan Paskibra. Klik pada gambar untuk memperbesar.",
    cert_filter_all: "Semua Sertifikat (12)",
    cert_filter_main: "Sertifikat Utama (1)",
    cert_filter_paski: "Lomba Paskibra (11)",
    cert_zoom: "Perbesar",
    cert_main_badge: "Sertifikat Utama",
    cert_main_title: "Sertifikat Kompetensi & Penghargaan Utama",
    cert_main_desc: "Bukti pencapaian dan kualifikasi resmi yang diraih selama menempuh pendidikan di SMKN 1 Blitar. Menampilkan dedikasi dalam penguasaan materi kejuruan maupun kegiatan pengembangan diri.",
    cert_view_full: "Lihat Ukuran Penuh",
    cert_paski_heading: "Galeri Sertifikat Lomba Paskibra (11 Sertifikat)",

    contact_tag: "Mari Terhubung",
    contact_title: "Hubungi Saya",
    contact_subtitle: "Tertarik berdiskusi seputar projek IT, jaringan komputer, atau kolaborasi kegiatan? Silakan hubungi saya melalui Instagram pribadi atau alamat email di bawah ini.",
    contact_ig_label: "Instagram Pribadi",
    contact_ig_cta: "Kunjungi Profil Instagram",
    contact_email_label: "Email Resmi",
    contact_email_cta: "Kirim Pesan Email",
    btn_copy: "Salin",
    btn_close: "Tutup",
    footer_rights: "Hak Cipta Dilindungi Undang-Undang."
  },
  en: {
    nav_about: "About Me",
    nav_projects: "Projects",
    nav_skills: "Skills",
    nav_certs: "Certificates",
    nav_contact: "Contact",

    hero_welcome: "Welcome to My Portfolio",
    hero_subtitle: "Student at SMKN 1 Blitar • Computer Network & Telecommunications Engineering (TJKT) & Paskibra",
    hero_intro: "Combining technical precision in network infrastructure and information system development with high discipline as an active Paskibra competitor.",
    hero_btn_projects: "View Projects",
    hero_btn_contact: "Contact Me",

    about_tag: "Brief Profile",
    about_title: "About Me",
    about_heading: "SMKN 1 Blitar Student — TJKT Major & Paskibra Member",
    about_p1: "Hello! I am Elvaria Ribka, an active student at SMKN 1 Blitar majoring in Computer Network and Telecommunications Engineering (TJKT). I have a strong passion for database system design, point-of-sale cashier software management, and computer networking technologies.",
    about_p2: "Beyond academics, I am also a dedicated Paskibra (Flag Hoisting Troop) member who actively trains and has participated in numerous marching and Paskibra competitions. These experiences have shaped me into a disciplined, resilient individual capable of solid teamwork.",
    about_card1_title: "Academics & Technology (TJKT)",
    about_card1_desc: "Focusing on computer network administration, telecommunications infrastructure setup, relational database management, and structured cashier application development.",
    about_card2_title: "Organization & Paskibra Achievements",
    about_card2_sub: "Active Competition Participant",
    about_card2_desc: "Experienced in competing across various school and regional Paskibra championships, honing leadership, focus, and mental endurance under pressure.",

    proj_tag: "Works & Implementation",
    proj_title: "My Projects",
    proj_subtitle: "Selected information system and data management projects developed during my studies in the TJKT program.",
    proj1_title: "Point of Sale (Cashier) System",
    proj1_desc: "A fast and accurate sales transaction recording application. Features automatic total calculation, product stock inventory management, receipt printing, and daily sales report summaries.",
    proj2_title: "Database Design & Management",
    proj2_desc: "Relational database architecture design (ERD & table normalization), structured data management using SQL commands (CRUD & table relationships), ensuring data integrity and security.",
    btn_detail: "View Details",

    skill_tag: "Competencies & Character",
    skill_title: "My Skills",
    skill_subtitle: "A blend of technical competencies from Computer Network & Telecommunications Engineering and leadership traits cultivated through Paskibra.",
    skill_hard_title: "Technical Skills (TJKT & IT)",
    skill_hard_sub: "Major Competencies & System Development",
    hs_1: "Computer Network Administration & Configuration",
    hs_2: "Database Design & Management (SQL)",
    hs_3: "Point of Sale (Cashier) System Development",
    hs_4: "Telecommunications Infrastructure & Device Installation",
    hs_5: "Hardware & Software Troubleshooting",

    skill_soft_title: "Soft Skills & Leadership",
    skill_soft_sub: "Built Through Paskibra Organization & Competitions",
    ss_1: "High Discipline & Accountability",
    ss_2: "Teamwork & Squad Synchronization",
    ss_3: "Leadership & Decisive Decision-Making",
    ss_4: "Mental Resilience & Focus Under Pressure",
    ss_5: "Time Management & Effective Communication",

    cert_tag: "Honors & Achievements",
    cert_title: "Certificates & Awards",
    cert_subtitle: "Documentation of main competency certificate along with 11 Paskibra competition certificates. Click any image to enlarge.",
    cert_filter_all: "All Certificates (12)",
    cert_filter_main: "Main Certificate (1)",
    cert_filter_paski: "Paskibra Competitions (11)",
    cert_zoom: "Enlarge",
    cert_main_badge: "Main Certificate",
    cert_main_title: "Main Competency & Achievement Certificate",
    cert_main_desc: "Official proof of accomplishment and qualification earned during studies at SMKN 1 Blitar, reflecting dedication in both vocational mastery and personal development.",
    cert_view_full: "View Full Size",
    cert_paski_heading: "Paskibra Competition Certificates Gallery (11 Certificates)",

    contact_tag: "Let's Connect",
    contact_title: "Get In Touch",
    contact_subtitle: "Interested in discussing IT projects, computer networking, or event collaborations? Feel free to reach out via my personal Instagram or email below.",
    contact_ig_label: "Personal Instagram",
    contact_ig_cta: "Visit Instagram Profile",
    contact_email_label: "Official Email",
    contact_email_cta: "Send an Email",
    btn_copy: "Copy",
    btn_close: "Close",
    footer_rights: "All Rights Reserved."
  }
};

// Fungsi untuk mengganti bahasa seluruh halaman secara langsung (ID <-> EN)
function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  document.getElementById('btn-lang-id').classList.toggle('active', lang === 'id');
  document.getElementById('btn-lang-en').classList.toggle('active', lang === 'en');

  const dict = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  // Render ulang galeri 11 sertifikat Paskibra agar label bahasanya ikut menyesuaikan
  renderPaskibraCertificates();
}

/* ----------------------------------------------------------------------------
   6. SALIN ALAMAT EMAIL KE CLIPBOARD + TAMPILKAN TOAST NOTIFIKASI
   ---------------------------------------------------------------------------- */
function copyEmailToClipboard() {
  const email = 'ribkaelvaria@gmail.com';
  const tempInput = document.createElement('input');
  tempInput.value = email;
  document.body.appendChild(tempInput);
  tempInput.select();
  tempInput.setSelectionRange(0, 99999);

  try {
    document.execCommand('copy');
  } catch (err) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
  }
  document.body.removeChild(tempInput);

  const toastText = document.getElementById('copyToastText');
  toastText.textContent = currentLang === 'id'
    ? `Email ${email} berhasil disalin!`
    : `Email ${email} copied to clipboard!`;

  const toastEl = document.getElementById('copyToast');
  const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3000 });
  toast.show();
}

/* ----------------------------------------------------------------------------
   7. INISIALISASI SAAT HALAMAN SELESAI DIMUAT (DOMContentLoaded)
   ---------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  // Menampilkan 11 kartu sertifikat lomba Paskibra (pas1.jpg - pas11.jpg)
  renderPaskibraCertificates();

  // Menutup menu navbar mobile secara otomatis setelah pengguna memilih link menu
  const navLinks = document.querySelectorAll('.navbar-collapse .nav-link');
  const navbarCollapse = document.getElementById('mainNavbar');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navbarCollapse.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
      }
    });
  });
});