import { useState } from 'react';

/**
 * Shared wedding invitation cover -> revealed content wrapper used across templates.
 */
export default function InvitationShell({
  className = '',
  contentClassName = '',
  renderCover,
  decorativeOverlay = null,
  children,
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`min-h-screen flex flex-col items-center w-full max-w-full overflow-x-hidden scrollbar-hide relative ${className}`}
    >
      {decorativeOverlay}

      <section
        className={`w-full min-h-screen flex flex-col items-center justify-center p-8 transition-all duration-1000 z-10 ${
          isOpen
            ? 'opacity-0 h-0 overflow-hidden absolute pointer-events-none'
            : 'opacity-100 relative'
        }`}
      >
        {renderCover({ openInvitation: () => setIsOpen(true) })}
      </section>

      <div
        className={`w-full max-w-md mx-auto transition-opacity duration-1000 z-10 ${contentClassName} ${
          isOpen ? 'opacity-100 block' : 'opacity-0 hidden'
        }`}
      >
        {children}
      </div>
    </div>
  );
}
