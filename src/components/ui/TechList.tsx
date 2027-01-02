export interface TechListProps {
  items: string[];
  className?: string;
}

export function TechList({ items, className }: TechListProps) {
  if (!items || items.length === 0) return null;
  const classes = ['tech-list', className ?? ''].filter(Boolean).join(' ');
  return (
    <div className={classes}>
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}
