import type { ReactNode } from 'react';

export interface SectionHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
}

export function SectionHeader({ title, description, actions }: SectionHeaderProps) {
  if (actions) {
    return (
      <div className="section-header-row">
        <div className="section-header-compact">
          <h2>{title}</h2>
          {description ? <p className="section-desc">{description}</p> : null}
        </div>
        {actions}
      </div>
    );
  }

  return (
    <div className="section-header">
      <h2>{title}</h2>
      {description ? <p className="section-desc">{description}</p> : null}
    </div>
  );
}
