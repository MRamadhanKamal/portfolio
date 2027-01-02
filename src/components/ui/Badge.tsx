import type { ReactNode } from 'react';

export interface BadgeProps {
  children: ReactNode;
  tone?: 'accent' | 'neutral';
  className?: string;
}

export function Badge({ children, tone = 'accent', className }: BadgeProps) {
  const classes = ['tag-badge', tone === 'neutral' ? 'tag-neutral' : '', className ?? '']
    .filter(Boolean)
    .join(' ');
  return <span className={classes}>{children}</span>;
}
