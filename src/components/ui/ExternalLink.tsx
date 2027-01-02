import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { uiCopy } from '../../utils/i18n';
import { isExternalUrl, safeUrl } from '../../utils/url';

export interface ExternalLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  showIcon?: boolean;
  iconSize?: number;
}

export function ExternalLink({
  href,
  children,
  className,
  showIcon = true,
  iconSize = 14,
}: ExternalLinkProps) {
  const { lang } = useLanguage();
  const resolved = safeUrl(href);
  const external = isExternalUrl(resolved);

  return (
    <a
      className={className}
      href={resolved}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      {children}
      {external && showIcon ? (
        <ArrowUpRight
          size={iconSize}
          strokeWidth={2}
          className="icon-nudge-diag"
          aria-hidden="true"
        />
      ) : null}
      {external ? <span className="sr-only"> ({uiCopy[lang].opensInNewTab})</span> : null}
    </a>
  );
}
