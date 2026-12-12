/**
 * Reusable smartphone bezel + notch container shared by Hero mockup and LiveDemo preview.
 */
export default function PhoneFrame({
  children,
  className = '',
  screenClassName = '',
  notchIndicatorClassName = 'bg-surface-container-highest',
  showHomeIndicator = false,
}) {
  return (
    <div
      className={`relative bg-on-background border-4 border-on-background overflow-hidden ${className}`}
    >
      {/* Top Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-on-background rounded-b-2xl z-30 flex items-center justify-center">
        <div className={`w-12 h-1.5 rounded-full ${notchIndicatorClassName}`} />
      </div>

      {/* Inner Display Screen */}
      <div className={`w-full h-full relative overflow-hidden ${screenClassName}`}>
        {children}

        {showHomeIndicator && (
          <div className="w-full py-1.5 bg-on-background flex justify-center items-center">
            <div className="w-20 h-1 bg-surface rounded-full" />
          </div>
        )}
      </div>
    </div>
  );
}
