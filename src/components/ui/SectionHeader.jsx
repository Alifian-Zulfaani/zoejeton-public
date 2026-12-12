/**
 * Reusable neo-brutalist section header with optional badge, description, and right-aligned action.
 */
export default function SectionHeader({
  badge,
  badgeClassName = 'bg-primary text-on-primary',
  title,
  description,
  align = 'left',
  descriptionClassName = '',
  className = 'mb-16',
  action,
}) {
  const isCentered = align === 'center';

  const headerContent = (
    <div className={isCentered ? 'text-center' : ''}>
      {badge && (
        <div
          className={`inline-block px-3 py-1 font-label-caps text-xs font-bold uppercase mb-4 tracking-wider ${badgeClassName}`}
        >
          {badge}
        </div>
      )}
      <h2 className="font-display-lg text-headline-lg uppercase leading-none mb-4">
        {title}
      </h2>
      {description && (
        <p
          className={`font-body-lg text-on-surface-variant ${
            isCentered ? 'max-w-lg mx-auto' : 'max-w-2xl'
          } ${descriptionClassName}`}
        >
          {description}
        </p>
      )}
    </div>
  );

  if (!action) {
    return <div className={className}>{headerContent}</div>;
  }

  return (
    <div className={`flex flex-col md:flex-row md:items-end justify-between gap-6 ${className}`}>
      {headerContent}
      <div className="shrink-0">{action}</div>
    </div>
  );
}
