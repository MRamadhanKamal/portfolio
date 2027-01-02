import type { Lang } from '../types/portfolio';
import { uiCopy } from '../utils/i18n';

interface ArchitectureDiagramProps {
  slug: string;
  lang: Lang;
}

export function ArchitectureDiagram({ slug, lang }: ArchitectureDiagramProps) {
  const isId = lang === 'id';
  const copy = uiCopy[lang];

  if (slug === 'iis-alfamidi') {
    return (
      <figure className="arch-figure">
        <div
          className="arch-scroll"
          role="region"
          tabIndex={0}
          aria-label={copy.diagramScrollAria}
        >
          <svg
            className="arch-svg"
            viewBox="0 0 760 290"
            role="img"
            aria-labelledby="arch-iis-title"
            xmlns="http://www.w3.org/2000/svg"
          >
            <title id="arch-iis-title">
              {isId
                ? 'Diagram arsitektur tiga lapis IIS Alfamidi: Dashboard React, Aplikasi Flutter, Backend Flask, PostgreSQL, dan Firebase Cloud Messaging.'
                : 'IIS Alfamidi three-tier architecture diagram: React dashboard, Flutter field app, Flask API, PostgreSQL database, and Firebase Cloud Messaging.'}
            </title>
            <defs>
              <marker
                id="arr-cobalt"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path className="arch-arrow-accent" d="M 0 1 L 8 5 L 0 9 z" />
              </marker>
              <marker
                id="arr-slate"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path className="arch-arrow-muted" d="M 0 1 L 8 5 L 0 9 z" />
              </marker>
            </defs>

            <rect className="arch-bg" x="0" y="0" width="760" height="290" rx="10" />

            {/* Clients Column */}
            <rect className="arch-node" x="28" y="34" width="190" height="92" rx="8" strokeWidth="1.2" />
            <text className="arch-title" x="44" y="60" fontFamily="Hanken Grotesk, sans-serif" fontSize="13.5" fontWeight="700">
              {isId ? 'Dashboard Web' : 'Web Dashboard'}
            </text>
            <text className="arch-tech" x="44" y="80" fontFamily="JetBrains Mono, monospace" fontSize="12">
              React · TypeScript
            </text>
            <text className="arch-body" x="44" y="102" fontFamily="Hanken Grotesk, sans-serif" fontSize="12">
              {isId ? '20+ halaman · Penugasan PIC' : '20+ pages · PIC assignment'}
            </text>

            <rect className="arch-node" x="28" y="164" width="190" height="92" rx="8" strokeWidth="1.2" />
            <text className="arch-title" x="44" y="190" fontFamily="Hanken Grotesk, sans-serif" fontSize="13.5" fontWeight="700">
              {isId ? 'Aplikasi Lapangan' : 'Field Mobile App'}
            </text>
            <text className="arch-tech" x="44" y="210" fontFamily="JetBrains Mono, monospace" fontSize="12">
              Flutter · Provider
            </text>
            <text className="arch-body" x="44" y="232" fontFamily="Hanken Grotesk, sans-serif" fontSize="12">
              {isId ? 'QR scan · GPS · Bukti foto' : 'QR scan · GPS · Photo proof'}
            </text>

            {/* API Hub */}
            <rect className="arch-hub" x="274" y="72" width="216" height="146" rx="8" strokeWidth="1.5" />
            <text className="arch-title" x="292" y="102" fontFamily="Hanken Grotesk, sans-serif" fontSize="14.5" fontWeight="800">
              {isId ? 'Backend REST API' : 'REST API Backend'}
            </text>
            <text className="arch-tech" x="292" y="122" fontFamily="JetBrains Mono, monospace" fontSize="12">
              Python · Flask
            </text>
            <line className="arch-divider" x1="292" y1="136" x2="472" y2="136" strokeWidth="1" />
            <text className="arch-body" x="292" y="158" fontFamily="Hanken Grotesk, sans-serif" fontSize="12">
              {isId ? '• 120+ endpoint REST API' : '• 120+ REST endpoints'}
            </text>
            <text className="arch-body" x="292" y="177" fontFamily="Hanken Grotesk, sans-serif" fontSize="12">
              • JWT RBAC &amp; Swagger
            </text>
            <text className="arch-body" x="292" y="196" fontFamily="Hanken Grotesk, sans-serif" fontSize="12">
              {isId ? '• Transaksi multi-tahap' : '• Transactional writes'}
            </text>

            {/* Data & Notification Column */}
            <rect className="arch-node" x="546" y="34" width="186" height="92" rx="8" strokeWidth="1.2" />
            <text className="arch-title" x="562" y="60" fontFamily="Hanken Grotesk, sans-serif" fontSize="13.5" fontWeight="700">
              PostgreSQL
            </text>
            <text className="arch-tech" x="562" y="80" fontFamily="JetBrains Mono, monospace" fontSize="12">
              {isId ? '26 Model Relasional' : '26 Relational Models'}
            </text>
            <text className="arch-body" x="562" y="102" fontFamily="Hanken Grotesk, sans-serif" fontSize="12">
              {isId ? 'Aset · Jadwal · Audit log' : 'Assets · Schedules · Logs'}
            </text>

            <rect className="arch-node" x="546" y="164" width="186" height="92" rx="8" strokeWidth="1.2" />
            <text className="arch-title" x="562" y="190" fontFamily="Hanken Grotesk, sans-serif" fontSize="13.5" fontWeight="700">
              Firebase (FCM)
            </text>
            <text className="arch-tech" x="562" y="210" fontFamily="JetBrains Mono, monospace" fontSize="12">
              {isId ? 'Push Real-time' : 'Real-time Push'}
            </text>
            <text className="arch-body" x="562" y="232" fontFamily="Hanken Grotesk, sans-serif" fontSize="12">
              {isId ? 'Event Web & Mobile' : 'Web & Mobile events'}
            </text>

            {/* Connectors */}
            <path className="arch-link-accent" d="M 218 80 L 246 80 L 246 122 L 272 122" fill="none" strokeWidth="1.5" markerEnd="url(#arr-cobalt)" />
            <path className="arch-link-accent" d="M 218 210 L 246 210 L 246 168 L 272 168" fill="none" strokeWidth="1.5" markerEnd="url(#arr-cobalt)" />
            <path className="arch-link-muted" d="M 490 122 L 518 122 L 518 80 L 544 80" fill="none" strokeWidth="1.5" markerEnd="url(#arr-slate)" />
            <path className="arch-link-muted" d="M 490 168 L 518 168 L 518 210 L 544 210" fill="none" strokeWidth="1.5" markerEnd="url(#arr-slate)" />

            <text className="arch-body" x="235" y="72" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              JSON
            </text>
            <text className="arch-body" x="235" y="226" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              JWT
            </text>
            <text className="arch-body" x="498" y="72" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              SQL
            </text>
            <text className="arch-body" x="498" y="226" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              FCM
            </text>
          </svg>
        </div>
        <p className="arch-scroll-hint" aria-hidden="true">
          {copy.diagramScrollHint}
        </p>
        <figcaption className="arch-caption">
          {isId
            ? 'Alur data tiga lapis IIS Alfamidi yang menyatukan klien web, mobile, API pusat, database relasional, dan notifikasi real-time.'
            : 'Three-tier IIS Alfamidi data flow unifying web, mobile, central REST API, relational storage, and real-time notifications.'}
        </figcaption>
      </figure>
    );
  }

  if (slug === 'cnn-face-recognition-attendance') {
    return (
      <figure className="arch-figure">
        <div
          className="arch-scroll"
          role="region"
          tabIndex={0}
          aria-label={copy.diagramScrollAria}
        >
          <svg
            className="arch-svg"
            viewBox="0 0 760 220"
            role="img"
            aria-labelledby="arch-cnn-title"
            xmlns="http://www.w3.org/2000/svg"
          >
            <title id="arch-cnn-title">
              {isId
                ? 'Diagram pemisahan layanan: Aplikasi Web Laravel terhubung melalui REST HTTP ke Microservice Python FastAPI.'
                : 'Decoupled service diagram: Laravel web application communicating over HTTP REST with a Python FastAPI microservice.'}
            </title>
            <defs>
              <marker
                id="arr-cnn"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path className="arch-arrow-accent" d="M 0 1 L 8 5 L 0 9 z" />
              </marker>
            </defs>

            <rect className="arch-bg" x="0" y="0" width="760" height="220" rx="10" />

            <rect className="arch-node" x="30" y="50" width="184" height="120" rx="8" strokeWidth="1.2" />
            <text className="arch-title" x="48" y="82" fontFamily="Hanken Grotesk, sans-serif" fontSize="13.5" fontWeight="700">
              {isId ? 'Portal Web' : 'Web Portal'}
            </text>
            <text className="arch-tech" x="48" y="102" fontFamily="JetBrains Mono, monospace" fontSize="12">
              Laravel · Tailwind CSS
            </text>
            <text className="arch-body" x="48" y="126" fontFamily="Hanken Grotesk, sans-serif" fontSize="12">
              {isId ? 'Auth · Kelas · Laporan' : 'Auth · Classes · Reports'}
            </text>
            <text className="arch-muted" x="48" y="146" fontFamily="JetBrains Mono, monospace" fontSize="9.8">
              cnn-web-application
            </text>

            <rect className="arch-hub" x="288" y="50" width="194" height="120" rx="8" strokeWidth="1.5" />
            <text className="arch-title" x="306" y="82" fontFamily="Hanken Grotesk, sans-serif" fontSize="13.5" fontWeight="800">
              {isId ? 'Microservice API' : 'API Microservice'}
            </text>
            <text className="arch-tech" x="306" y="102" fontFamily="JetBrains Mono, monospace" fontSize="12">
              Python · FastAPI
            </text>
            <text className="arch-body" x="306" y="126" fontFamily="Hanken Grotesk, sans-serif" fontSize="12">
              {isId ? 'Endpoint inferensi wajah' : 'Face verification endpoint'}
            </text>
            <text className="arch-body" x="306" y="146" fontFamily="JetBrains Mono, monospace" fontSize="9.8">
              cnn-mr-team
            </text>

            <rect className="arch-node" x="556" y="50" width="174" height="120" rx="8" strokeWidth="1.2" />
            <text className="arch-title" x="574" y="82" fontFamily="Hanken Grotesk, sans-serif" fontSize="13.5" fontWeight="700">
              {isId ? 'Model & Hasil' : 'Model & Logs'}
            </text>
            <text className="arch-tech" x="574" y="102" fontFamily="JetBrains Mono, monospace" fontSize="12">
              ResNet-50 / 101
            </text>
            <text className="arch-body" x="574" y="126" fontFamily="Hanken Grotesk, sans-serif" fontSize="12">
              {isId ? 'Skor verifikasi JSON' : 'JSON match response'}
            </text>
            <text className="arch-body" x="574" y="146" fontFamily="Hanken Grotesk, sans-serif" fontSize="12">
              {isId ? 'Tersimpan di web DB' : 'Stored in web DB'}
            </text>

            <path className="arch-link-accent" d="M 214 110 L 286 110" fill="none" strokeWidth="1.6" markerEnd="url(#arr-cnn)" />
            <path className="arch-link-accent" d="M 482 110 L 554 110" fill="none" strokeWidth="1.6" markerEnd="url(#arr-cnn)" />
            <text className="arch-body" x="225" y="100" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              HTTP REST
            </text>
            <text className="arch-body" x="498" y="100" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              JSON
            </text>
          </svg>
        </div>
        <p className="arch-scroll-hint" aria-hidden="true">
          {copy.diagramScrollHint}
        </p>
        <figcaption className="arch-caption">
          {isId
            ? 'Pemisahan repositori menjaga dependensi PHP dan Python independen saat pengembangan maupun deployment.'
            : 'Repository separation keeps PHP and Python dependencies independent across development and deployment.'}
        </figcaption>
      </figure>
    );
  }

  if (slug === 'qr-code-student-attendance') {
    return (
      <figure className="arch-figure">
        <div
          className="arch-scroll"
          role="region"
          tabIndex={0}
          aria-label={copy.diagramScrollAria}
        >
          <svg
            className="arch-svg"
            viewBox="0 0 760 200"
            role="img"
            aria-labelledby="arch-qr-title"
            xmlns="http://www.w3.org/2000/svg"
          >
            <title id="arch-qr-title">
              {isId
                ? 'Diagram alur Sistem Presensi QR-Code: Scan kartu siswa, validasi jadwal di Laravel, dan penyimpanan MySQL.'
                : 'QR-Code Student Attendance flow: student card scan, Laravel schedule validation, and MySQL persistence.'}
            </title>
            <defs>
              <marker
                id="arr-qr"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path className="arch-arrow-accent" d="M 0 1 L 8 5 L 0 9 z" />
              </marker>
            </defs>

            <rect className="arch-bg" x="0" y="0" width="760" height="200" rx="10" />

            <rect className="arch-node" x="30" y="44" width="184" height="112" rx="8" strokeWidth="1.2" />
            <text className="arch-title" x="48" y="76" fontFamily="Hanken Grotesk, sans-serif" fontSize="13.5" fontWeight="700">
              {isId ? 'Scan Kartu QR' : 'QR Card Scan'}
            </text>
            <text className="arch-tech" x="48" y="96" fontFamily="JetBrains Mono, monospace" fontSize="12">
              {isId ? 'Token unik siswa' : 'Unique student token'}
            </text>
            <text className="arch-body" x="48" y="120" fontFamily="Hanken Grotesk, sans-serif" fontSize="12">
              {isId ? '500+ siswa aktif' : '500+ active students'}
            </text>

            <rect className="arch-hub" x="288" y="44" width="194" height="112" rx="8" strokeWidth="1.5" />
            <text className="arch-title" x="306" y="76" fontFamily="Hanken Grotesk, sans-serif" fontSize="13.5" fontWeight="800">
              Laravel MVC
            </text>
            <text className="arch-tech" x="306" y="96" fontFamily="JetBrains Mono, monospace" fontSize="12">
              {isId ? 'Validasi sisi server' : 'Server-side validation'}
            </text>
            <text className="arch-body" x="306" y="120" fontFamily="Hanken Grotesk, sans-serif" fontSize="12">
              {isId ? 'Cek jadwal & duplikasi' : 'Schedule & duplicate check'}
            </text>

            <rect className="arch-node" x="556" y="44" width="174" height="112" rx="8" strokeWidth="1.2" />
            <text className="arch-title" x="574" y="76" fontFamily="Hanken Grotesk, sans-serif" fontSize="13.5" fontWeight="700">
              MySQL
            </text>
            <text className="arch-tech" x="574" y="96" fontFamily="JetBrains Mono, monospace" fontSize="12">
              {isId ? 'Data relasional' : 'Relational tables'}
            </text>
            <text className="arch-body" x="574" y="120" fontFamily="Hanken Grotesk, sans-serif" fontSize="12">
              {isId ? 'Siswa · Jadwal · Rekap' : 'Students · Schedules · Logs'}
            </text>

            <path className="arch-link-accent" d="M 214 100 L 286 100" fill="none" strokeWidth="1.6" markerEnd="url(#arr-qr)" />
            <path className="arch-link-accent" d="M 482 100 L 554 100" fill="none" strokeWidth="1.6" markerEnd="url(#arr-qr)" />
            <text className="arch-body" x="231" y="90" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              HTTPS
            </text>
            <text className="arch-body" x="506" y="90" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              SQL
            </text>
          </svg>
        </div>
        <p className="arch-scroll-hint" aria-hidden="true">
          {copy.diagramScrollHint}
        </p>
        <figcaption className="arch-caption">
          {isId
            ? 'Seluruh token QR diverifikasi terhadap jadwal aktif di server sebelum dicatat ke MySQL.'
            : 'Every QR token is verified against active class schedules server-side before logging to MySQL.'}
        </figcaption>
      </figure>
    );
  }

  return null;
}
