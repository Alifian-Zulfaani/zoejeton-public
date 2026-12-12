import { FEATURES } from '../data/landing';
import SectionHeader from './ui/SectionHeader';

export default function Features() {
  return (
    <section
      id="features"
      className="py-24 bg-surface-container-low px-gutter border-b-4 border-on-background"
    >
      <div className="max-w-container-max mx-auto">
        <SectionHeader
          title="Fitur Lengkap"
          description="Semua yang Anda butuhkan untuk undangan digital yang praktis dan elegan."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-1 brutalist-border bg-on-background">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className={`bg-surface p-10 ${feature.hoverBg} transition-colors group`}
            >
              <span className="material-symbols-outlined text-5xl mb-6 block group-hover:scale-110 transition-transform">
                {feature.icon}
              </span>
              <h3 className="font-headline-md uppercase mb-4">{feature.title}</h3>
              <p className="font-body-md text-on-surface-variant">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
