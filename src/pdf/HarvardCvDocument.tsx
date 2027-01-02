import { Document, Link, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import type { Lang, PortfolioData } from '../types/portfolio';
import { formatPeriod, pickList, pickText, uiCopy } from '../utils/i18n';
import { formatDisplayUrl, safeUrl } from '../utils/url';

/* Harvard / ATS-compliant single-column 1-page A4 vector PDF using built-in Helvetica */
const styles = StyleSheet.create({
  page: {
    fontFamily: 'Helvetica',
    fontSize: 8.3,
    lineHeight: 1.28,
    color: '#111827',
    paddingTop: 28,
    paddingBottom: 26,
    paddingHorizontal: 36,
    backgroundColor: '#FFFFFF',
  },
  header: {
    alignItems: 'center',
    marginBottom: 10,
  },
  name: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 16.5,
    lineHeight: 1.18,
    letterSpacing: 0.4,
    color: '#000000',
    marginBottom: 5,
  },
  contactLine: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 8,
    lineHeight: 1.35,
    color: '#1F2937',
    marginBottom: 1.5,
  },
  contactLink: {
    color: '#111827',
    textDecoration: 'none',
  },
  sep: {
    marginHorizontal: 5,
    color: '#6B7280',
  },
  section: {
    marginBottom: 6,
  },
  sectionTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 8.7,
    letterSpacing: 0.7,
    color: '#000000',
    borderBottomWidth: 0.75,
    borderBottomColor: '#111827',
    paddingBottom: 1.2,
    marginBottom: 3.5,
  },
  paragraph: {
    fontSize: 8.2,
    lineHeight: 1.26,
    color: '#1F2937',
  },
  entry: {
    marginBottom: 3.6,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 0.8,
  },
  entryTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 8.5,
    color: '#000000',
  },
  entryDate: {
    fontSize: 7.9,
    color: '#374151',
    flexShrink: 0,
    marginLeft: 10,
  },
  entrySub: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 1.2,
  },
  entryCompany: {
    fontFamily: 'Helvetica-Oblique',
    fontSize: 8.1,
    color: '#1F2937',
  },
  projectTech: {
    fontFamily: 'Helvetica-Oblique',
    fontSize: 7.9,
    color: '#374151',
  },
  projectLinksLine: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginBottom: 1.4,
  },
  projectLink: {
    fontSize: 7.65,
    color: '#1E40AF',
    textDecoration: 'none',
  },
  linkSep: {
    fontSize: 7.65,
    color: '#6B7280',
    marginHorizontal: 5,
  },
  bulletRow: {
    flexDirection: 'row',
    marginBottom: 1.1,
    paddingLeft: 6,
  },
  bulletGlyph: {
    width: 8,
    fontSize: 8,
    color: '#111827',
  },
  bulletText: {
    flex: 1,
    fontSize: 8.1,
    lineHeight: 1.24,
    color: '#1F2937',
  },
  skillRow: {
    marginBottom: 1.4,
    fontSize: 8.1,
    lineHeight: 1.24,
    color: '#1F2937',
  },
  skillLabel: {
    fontFamily: 'Helvetica-Bold',
    color: '#000000',
  },
  certRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 1.2,
    fontSize: 8.15,
    color: '#1F2937',
  },
});

function shortLinkLabel(raw: string): string {
  return raw
    .replace(/^View External /i, '')
    .replace(/^Lihat /i, '')
    .replace(/^Repo /i, '')
    .replace(/ \/ Model( Repo)?$/i, '')
    .replace(/ Repo$/i, '');
}

export function HarvardCvDocument({ data, lang }: { data: PortfolioData; lang: Lang }) {
  const headings = uiCopy[lang].cvHeadings;
  const { profile, contact, education } = data;

  const experiences = [...(data.experience ?? [])]
    .filter((item) => item.published && item.includeInCv)
    .sort((a, b) => a.order - b.order);

  const projects = [...(data.projects ?? [])]
    .filter((item) => item.published && item.includeInCv)
    .sort((a, b) => a.order - b.order);

  const skills = [...(data.skills ?? [])]
    .filter((item) => item.published && item.includeInCv)
    .sort((a, b) => a.order - b.order);

  const certs = (data.certifications ?? []).filter((item) => item.published && item.includeInCv);

  const contactLinks = contact.links ?? [];
  const whatsapp = contactLinks.find((l) => l.icon === 'whatsapp');
  const linkedin = contactLinks.find((l) => l.icon === 'linkedin');
  const github = contactLinks.find((l) => l.icon === 'github');

  return (
    <Document
      title={`${profile.name} — CV (${lang.toUpperCase()})`}
      author={profile.name}
      subject={`Software Engineer CV — ${profile.name}`}
      keywords="Software Engineer, Full-Stack, Mobile, Backend, React, TypeScript, Flutter, Flask, PostgreSQL, Laravel, FastAPI"
    >
      <Page size="A4" style={styles.page}>
        {/* Header — 2 symmetric lines, zero trailing pipes */}
        <View style={styles.header}>
          <Text style={styles.name}>{profile.name.toUpperCase()}</Text>
          <View style={styles.contactLine}>
            <Text>{profile.location}</Text>
            {whatsapp ? (
              <>
                <Text style={styles.sep}>|</Text>
                <Link src={safeUrl(whatsapp.url)} style={styles.contactLink}>
                  {whatsapp.value}
                </Link>
              </>
            ) : null}
            <Text style={styles.sep}>|</Text>
            <Link src={safeUrl(`mailto:${contact.email}`)} style={styles.contactLink}>
              {contact.email}
            </Link>
          </View>
          <View style={styles.contactLine}>
            {linkedin ? (
              <Link src={safeUrl(linkedin.url)} style={styles.contactLink}>
                {formatDisplayUrl(linkedin.url)}
              </Link>
            ) : null}
            {linkedin && github ? <Text style={styles.sep}>|</Text> : null}
            {github ? (
              <Link src={safeUrl(github.url)} style={styles.contactLink}>
                {formatDisplayUrl(github.url)}
              </Link>
            ) : null}
            {(linkedin || github) && profile.portfolioUrl ? (
              <Text style={styles.sep}>|</Text>
            ) : null}
            {profile.portfolioUrl ? (
              <Link src={safeUrl(profile.portfolioUrl)} style={styles.contactLink}>
                {formatDisplayUrl(profile.portfolioUrl)}
              </Link>
            ) : null}
          </View>
        </View>

        {/* Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{headings.summary}</Text>
          <Text style={styles.paragraph}>{pickText(profile.cvSummary, lang)}</Text>
        </View>

        {/* Education (Harvard standard: placed near top for recent graduates) */}
        <View style={styles.section} wrap={false}>
          <Text style={styles.sectionTitle}>{headings.education}</Text>
          <View style={styles.entryHeader}>
            <Text style={styles.entryTitle}>{education.institution}</Text>
            <Text style={styles.entryDate}>{formatPeriod(education.period, lang)}</Text>
          </View>
          <Text style={styles.entryCompany}>
            {pickText(education.degree, lang)} — {headings.gpa} {education.gpa}
          </Text>
        </View>

        {/* Work Experience */}
        {experiences.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{headings.experience}</Text>
            {experiences.map((exp, idx) => {
              const badge = pickText(exp.badge, lang);
              const roleTitle = badge
                ? `${pickText(exp.role, lang)} (${badge})`
                : pickText(exp.role, lang);
              const bullets = pickList(exp.bullets, lang);

              return (
                <View key={`${exp.company}-${idx}`} style={styles.entry} wrap={false}>
                  <View style={styles.entryHeader}>
                    <Text style={styles.entryTitle}>{exp.company}</Text>
                    <Text style={styles.entryDate}>{formatPeriod(exp.period, lang)}</Text>
                  </View>
                  <View style={styles.entrySub}>
                    <Text style={styles.entryCompany}>{roleTitle}</Text>
                  </View>
                  {bullets.map((bullet, bIdx) => (
                    <View key={bIdx} style={styles.bulletRow}>
                      <Text style={styles.bulletGlyph}>•</Text>
                      <Text style={styles.bulletText}>{bullet}</Text>
                    </View>
                  ))}
                </View>
              );
            })}
          </View>
        ) : null}

        {/* Selected Projects — compact 1-line inline links */}
        {projects.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{headings.projects}</Text>
            {projects.map((proj) => {
              const bullets = pickList(proj.cvBullets, lang);
              const links = proj.links ?? [];

              return (
                <View key={proj.slug} style={styles.entry} wrap={false}>
                  <View style={styles.entryHeader}>
                    <Text style={styles.entryTitle}>{pickText(proj.title, lang)}</Text>
                    <Text style={styles.entryDate}>{formatPeriod(proj.period, lang)}</Text>
                  </View>
                  <View style={styles.entrySub}>
                    <Text style={styles.projectTech}>{(proj.tech ?? []).join(', ')}</Text>
                  </View>
                  {links.length > 0 ? (
                    <View style={styles.projectLinksLine}>
                      {links.map((lnk, lIdx) => (
                        <View
                          key={lIdx}
                          style={{ flexDirection: 'row', alignItems: 'center' }}
                        >
                          {lIdx > 0 ? <Text style={styles.linkSep}>|</Text> : null}
                          <Link src={safeUrl(lnk.url)} style={styles.projectLink}>
                            {shortLinkLabel(pickText(lnk.label, lang))}: {formatDisplayUrl(lnk.url)}
                          </Link>
                        </View>
                      ))}
                    </View>
                  ) : null}
                  {bullets.map((bullet, bIdx) => (
                    <View key={bIdx} style={styles.bulletRow}>
                      <Text style={styles.bulletGlyph}>•</Text>
                      <Text style={styles.bulletText}>{bullet}</Text>
                    </View>
                  ))}
                </View>
              );
            })}
          </View>
        ) : null}

        {/* Technical Skills */}
        {skills.length > 0 ? (
          <View style={styles.section} wrap={false}>
            <Text style={styles.sectionTitle}>{headings.skills}</Text>
            {skills.map((group, idx) => (
              <Text key={idx} style={styles.skillRow}>
                <Text style={styles.skillLabel}>{pickText(group.category, lang)}: </Text>
                <Text>{(group.items ?? []).join(', ')}</Text>
              </Text>
            ))}
          </View>
        ) : null}

        {/* Certifications */}
        {certs.length > 0 ? (
          <View style={styles.section} wrap={false}>
            <Text style={styles.sectionTitle}>{headings.certifications}</Text>
            {certs.map((cert, idx) => (
              <View key={idx} style={styles.certRow}>
                <Text>
                  <Text style={styles.entryTitle}>{cert.name}</Text> — {cert.issuer}
                </Text>
                <Text style={styles.entryDate}>{cert.year}</Text>
              </View>
            ))}
          </View>
        ) : null}
      </Page>
    </Document>
  );
}
