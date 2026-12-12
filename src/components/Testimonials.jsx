import { TESTIMONIALS } from '../data/landing';
import SectionHeader from './ui/SectionHeader';

const DISPLAY_TESTIMONIALS = [...TESTIMONIALS, ...TESTIMONIALS];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 overflow-hidden border-b-4 border-on-background bg-surface"
    >
      <div className="max-w-container-max mx-auto px-gutter">
        <SectionHeader title="Kisah Bahagia Mereka" align="center" />
      </div>
      <div className="relative group">
        <div className="animate-scroll flex gap-8 py-4 px-4">
          {DISPLAY_TESTIMONIALS.map((t, idx) => (
            <div
              key={`${t.initials}-${idx}`}
              className="brutalist-card bg-surface-container-lowest p-8 w-[400px] flex-shrink-0"
            >
              <span className={`material-symbols-outlined ${t.color} text-5xl mb-4`}>
                format_quote
              </span>
              <p className="font-body-lg mb-8 italic">{t.quote}</p>
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 ${t.bg} brutalist-border flex items-center justify-center font-bold`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-label-bold">{t.name}</p>
                  <p className="text-sm text-on-surface-variant">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
