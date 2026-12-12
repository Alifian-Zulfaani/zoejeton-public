import { FOOTER_COLUMNS, SOCIAL_LINKS } from '../data/landing';

export default function Footer() {
  return (
    <footer className="bg-on-background text-surface border-t-4 border-on-background">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-24">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 items-start mb-24">
          <div className="lg:col-span-1">
            <span className="text-4xl font-display-lg font-black uppercase mb-8 block text-primary-fixed">
              Zoejeton
            </span>
            <p className="font-body-md text-surface-variant mb-10 max-w-xs leading-relaxed">
              Zoejeton menghadirkan undangan pernikahan digital premium dengan estetika neo-brutalist
              editorial. Kami menciptakan kenangan digital yang berkesan untuk momen bersejarah
              Anda.
            </p>
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  className="w-14 h-14 border-4 border-surface flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                  href={social.href}
                  aria-label={social.label}
                  {...(social.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="font-label-bold text-lg uppercase mb-8 text-primary-fixed">
                {col.title}
              </h2>
              <ul className="space-y-6">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      className="text-surface-variant hover:text-primary-fixed transition-colors uppercase font-label-bold"
                      href={link.href}
                    >
                      {link.label}
                      {link.badge && (
                        <span className="bg-primary text-on-primary px-2 py-0.5 text-xs ml-2">
                          {link.badge}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Watermark Section (Only top half of the letters visible) */}
        <div
          aria-hidden="true"
          className="relative overflow-hidden h-[8.1vw] xl:h-[105px] w-full mt-12"
        >
          <span className="text-[16.2vw] xl:text-[210px] font-display-lg font-black uppercase leading-none opacity-10 select-none pointer-events-none absolute top-0 left-0">
            ZOEJETON
          </span>
        </div>

        {/* Border / Line & Copyright */}
        <div className="border-t-4 border-surface/20 pt-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end">
            <p className="font-label-bold text-surface-variant uppercase mb-4 md:mb-0">
              © 2026 Zoejeton. Brutally crafted for beautiful milestones.
            </p>
            <p className="font-label-bold text-surface-variant uppercase">Made with Passion in ID</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
