import type { Discipline, Lang, LocalizedList, LocalizedString } from '../types/portfolio';

export function pickText(field: LocalizedString | undefined | null, lang: Lang): string {
  if (!field) return '';
  if (lang === 'id' && field.id && field.id.trim().length > 0) {
    return field.id;
  }
  return field.en || '';
}

export function pickList(field: LocalizedList | undefined | null, lang: Lang): string[] {
  if (!field) return [];
  if (lang === 'id' && Array.isArray(field.id) && field.id.length > 0) {
    return field.id;
  }
  return Array.isArray(field.en) ? field.en : [];
}

const ID_MONTH_MAP: Record<string, string> = {
  Dec: 'Des',
  Aug: 'Agu',
  May: 'Mei',
  Oct: 'Okt',
};

export function formatPeriod(period: string, lang: Lang): string {
  if (lang !== 'id' || !period) return period;
  return period
    .replace(/\b(Dec|Aug|May|Oct)\b/g, (match) => ID_MONTH_MAP[match] ?? match)
    .replace(/\bPresent\b/g, 'Saat ini');
}

export const disciplineLabels: Record<Discipline | 'all', Record<Lang, string>> = {
  all: { en: 'All', id: 'Semua' },
  'full-stack': { en: 'Full-Stack', id: 'Full-Stack' },
  mobile: { en: 'Mobile', id: 'Mobile' },
  backend: { en: 'Backend', id: 'Backend' },
};

export const uiCopy = {
  en: {
    skipToContent: 'Skip to main content',
    navProjects: 'Projects',
    navExperience: 'Experience',
    navSkills: 'Skills',
    navEducation: 'Education',
    navServices: 'Services',
    navContact: 'Contact',
    viewProjects: 'View Projects',
    heroRoleLine: 'Software Engineer | Full-Stack, Mobile & Backend',
    metaDescription:
      'Portfolio of Muhamad Ramadhan Kamal, Full-Stack Web, Mobile, and Backend Software Engineer.',
    downloadCv: 'Download CV (PDF)',
    generatingCvFor: 'Generating {lang} PDF…',
    cvDownloaded: 'CV Downloaded',
    cvDownloadedAnnounce: 'CV PDF download started.',
    cvError: 'Could not generate the PDF. Select the button again to retry.',
    cvOfflineError: 'You are offline. Reconnect to download the PDF.',
    retryCv: 'Retry CV (PDF)',
    errorBoundaryTitle: 'Something went wrong',
    errorBoundaryDesc:
      'This page could not be displayed. Reload the page or return to the homepage.',
    reloadPage: 'Reload Page',
    imageLoadFailed: 'Screenshot could not be loaded.',
    selectedProjects: 'Selected Projects',
    projectsDesc: 'Production systems with architecture case studies and source links.',
    filterAria: 'Filter projects by engineering discipline',
    emptyFilterTitle: 'No projects match this filter',
    emptyFilterDesc: 'Try selecting another discipline or view all published projects.',
    filterResultAnnounce: 'Showing {count} projects',
    filterResultAnnounceOne: 'Showing 1 project',
    resetFilter: 'Show All Projects',
    readCaseStudy: 'Read Case Study',
    workExperience: 'Work Experience',
    coreSkills: 'Core Skills',
    highlightsAria: 'Key engineering highlights',
    primaryNavAria: 'Primary navigation',
    langSwitchAria: 'Language switcher',
    menuToggleAria: 'Toggle navigation menu',
    opensInNewTab: 'opens in new tab',
    loadingPage: 'Loading case study…',
    education: 'Education',
    certifications: 'Certifications',
    servicesTitle: 'Services',
    servicesDesc:
      'Available for freelance and custom development, from company websites to full-stack web, mobile, and backend systems.',
    servicesCtaText: 'Have a website or app project in mind? Share your goals and timeline directly.',
    discussWhatsapp: 'Discuss via WhatsApp',
    sendProjectBrief: 'Send Project Brief',
    whatsappPrefill: 'Hi Ramadhan, I would like to discuss a website or application project.',
    gpaPrefix: 'GPA',
    sendEmail: 'Send an Email',
    copyEmail: 'Copy Email',
    emailCopied: 'Email Copied',
    emailCopiedAnnounce: 'Email address copied to clipboard.',
    copyFailed: 'Clipboard unavailable. Use Send an Email or the email link.',
    backToTop: 'Back to top',
    backToProjects: 'Back to Projects',
    onThisPage: 'On this page',
    caseProblem: 'Problem & Context',
    caseArchitecture: 'System Architecture',
    caseDecisions: 'Key Technical Decisions',
    caseOutcomes: 'Delivered Scope & Capabilities',
    caseScreenshots: 'Screenshots',
    caseStack: 'Tech Stack',
    diagramScrollAria: 'Architecture diagram (scroll horizontally)',
    diagramScrollHint: 'Swipe to see the full diagram →',
    caseOrganization: 'Organization',
    caseRole: 'Role',
    casePeriod: 'Period',
    nextProject: 'Next Case Study',
    notFoundTitle: 'Case study not found',
    notFoundDesc: 'This project does not exist or is currently saved as a draft.',
    pageNotFoundTitle: 'Page not found',
    pageNotFoundDesc: 'The page you are looking for does not exist or has been moved.',
    backHome: 'Back to Home',
    closePreview: 'Close image preview',
    prevImage: 'Previous screenshot',
    nextImage: 'Next screenshot',
    cvHeadings: {
      summary: 'SUMMARY',
      experience: 'WORK EXPERIENCE',
      projects: 'SELECTED PROJECTS',
      skills: 'TECHNICAL SKILLS',
      education: 'EDUCATION',
      certifications: 'CERTIFICATIONS',
      gpa: 'GPA',
    },
  },
  id: {
    skipToContent: 'Lewati ke konten utama',
    navProjects: 'Proyek',
    navExperience: 'Pengalaman',
    navSkills: 'Keahlian',
    navEducation: 'Pendidikan',
    navServices: 'Layanan',
    navContact: 'Kontak',
    viewProjects: 'Lihat Proyek',
    heroRoleLine: 'Software Engineer | Full-Stack, Mobile & Backend',
    metaDescription:
      'Portofolio Muhamad Ramadhan Kamal, Software Engineer Full-Stack Web, Mobile, dan Backend.',
    downloadCv: 'Unduh CV (PDF)',
    generatingCvFor: 'Membuat PDF {lang}…',
    cvDownloaded: 'CV Diunduh',
    cvDownloadedAnnounce: 'Unduhan CV PDF telah dimulai.',
    cvError: 'PDF gagal dibuat. Klik tombol lagi untuk mencoba ulang.',
    cvOfflineError: 'Anda sedang offline. Hubungkan internet lalu coba unduh lagi.',
    retryCv: 'Coba Unduh CV',
    errorBoundaryTitle: 'Terjadi kesalahan',
    errorBoundaryDesc:
      'Halaman ini tidak dapat ditampilkan. Muat ulang halaman atau kembali ke beranda.',
    reloadPage: 'Muat Ulang Halaman',
    imageLoadFailed: 'Tangkapan layar gagal dimuat.',
    selectedProjects: 'Proyek Pilihan',
    projectsDesc: 'Sistem produksi dengan studi kasus arsitektur dan tautan repositori.',
    filterAria: 'Filter proyek berdasarkan disiplin rekayasa',
    emptyFilterTitle: 'Belum ada proyek pada filter ini',
    emptyFilterDesc: 'Pilih disiplin lain atau tampilkan semua proyek yang dipublikasikan.',
    filterResultAnnounce: 'Menampilkan {count} proyek',
    filterResultAnnounceOne: 'Menampilkan 1 proyek',
    resetFilter: 'Tampilkan Semua Proyek',
    readCaseStudy: 'Baca Studi Kasus',
    workExperience: 'Pengalaman Kerja',
    coreSkills: 'Keahlian Utama',
    highlightsAria: 'Ringkasan pencapaian rekayasa',
    primaryNavAria: 'Navigasi utama',
    langSwitchAria: 'Pengalih bahasa',
    menuToggleAria: 'Buka atau tutup menu navigasi',
    opensInNewTab: 'buka di tab baru',
    loadingPage: 'Memuat studi kasus…',
    education: 'Pendidikan',
    certifications: 'Sertifikasi',
    servicesTitle: 'Layanan',
    servicesDesc:
      'Menerima proyek freelance dan pengembangan kustom, mulai dari website perusahaan hingga sistem web, aplikasi mobile, dan backend.',
    servicesCtaText:
      'Punya rencana pembuatan website atau aplikasi? Diskusikan kebutuhan dan jadwal proyek Anda langsung.',
    discussWhatsapp: 'Diskusi via WhatsApp',
    sendProjectBrief: 'Kirim Detail Proyek',
    whatsappPrefill:
      'Halo Ramadhan, saya ingin berdiskusi mengenai proyek pembuatan website atau aplikasi.',
    gpaPrefix: 'IPK',
    sendEmail: 'Kirim Email',
    copyEmail: 'Salin Email',
    emailCopied: 'Email Tersalin',
    emailCopiedAnnounce: 'Alamat email berhasil disalin.',
    copyFailed: 'Clipboard tidak tersedia. Gunakan Kirim Email atau tautan email.',
    backToTop: 'Kembali ke atas',
    backToProjects: 'Kembali ke Proyek',
    onThisPage: 'Di halaman ini',
    caseProblem: 'Masalah & Konteks',
    caseArchitecture: 'Arsitektur Sistem',
    caseDecisions: 'Keputusan Teknis Utama',
    caseOutcomes: 'Cakupan & Kapabilitas',
    caseScreenshots: 'Tangkapan Layar',
    caseStack: 'Stack Teknologi',
    diagramScrollAria: 'Diagram arsitektur (geser horizontal)',
    diagramScrollHint: 'Geser untuk melihat diagram lengkap →',
    caseOrganization: 'Organisasi',
    caseRole: 'Peran',
    casePeriod: 'Periode',
    nextProject: 'Studi Kasus Berikutnya',
    notFoundTitle: 'Studi kasus tidak ditemukan',
    notFoundDesc: 'Proyek ini tidak tersedia atau sedang disimpan sebagai draf.',
    pageNotFoundTitle: 'Halaman tidak ditemukan',
    pageNotFoundDesc: 'Halaman yang Anda cari tidak tersedia atau telah dipindahkan.',
    backHome: 'Kembali ke Beranda',
    closePreview: 'Tutup pratinjau gambar',
    prevImage: 'Tangkapan layar sebelumnya',
    nextImage: 'Tangkapan layar berikutnya',
    cvHeadings: {
      summary: 'RINGKASAN',
      experience: 'PENGALAMAN KERJA',
      projects: 'PROYEK PILIHAN',
      skills: 'KEAHLIAN TEKNIS',
      education: 'PENDIDIKAN',
      certifications: 'SERTIFIKASI',
      gpa: 'IPK',
    },
  },
} as const;
