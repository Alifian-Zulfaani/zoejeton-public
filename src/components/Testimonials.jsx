import { TESTIMONIALS } from '../data/landing';
import SectionHeader from './ui/SectionHeader';
import Icon from './ui/Icon';

function TestimonialCard({ item }) {
  return (
    <div className="brutalist-card bg-surface-container-lowest p-8 w-[400px] flex-shrink-0">
      <Icon name="format_quote" className={`w-12 h-12 ${item.color} mb-4`} />
      <p className="font-body-lg mb-8 italic">{item.quote}</p>
      <div className="flex items-center gap-4">
        <div
          className={`w-12 h-12 ${item.bg} brutalist-border flex items-center justify-center font-bold`}
        >
          {item.initials}
        </div>
        <div>
          <p className="font-label-bold">{item.name}</p>
          <p className="text-sm text-on-surface-variant">{item.location}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-20 py-24 overflow-hidden border-b-4 border-on-background bg-surface"
    >
      <div className="max-w-container-max mx-auto px-gutter">
        <SectionHeader title="Kisah Bahagia Mereka" align="center" />
      </div>
      <div className="relative group">
        <div className="animate-scroll flex gap-8 py-4 px-4">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.initials} item={t} />
          ))}
          <div className="flex gap-8" aria-hidden="true">
            {TESTIMONIALS.map((t) => (
              <TestimonialCard key={`${t.initials}-dup`} item={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
