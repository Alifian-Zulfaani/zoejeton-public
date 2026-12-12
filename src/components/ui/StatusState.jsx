/**
 * Consistent loading / error / not-found state block in the Zoejeton brutalist style.
 */
export default function StatusState({
  title,
  description,
  actionLabel,
  onAction,
  loading = false,
  fullScreen = true,
}) {
  return (
    <div
      className={`${
        fullScreen ? 'min-h-screen' : 'py-24'
      } bg-surface flex flex-col items-center justify-center text-center gap-4 px-6`}
    >
      <div
        className={`font-display-lg text-2xl uppercase ${loading ? 'animate-pulse' : ''}`}
      >
        {title}
      </div>
      {description && (
        <p className="font-body-md text-on-surface-variant max-w-md">{description}</p>
      )}
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-2 px-6 py-3 bg-primary text-on-primary font-label-bold uppercase brutalist-btn"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
