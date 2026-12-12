import { PRICING_PLANS } from '../data/landing';
import SectionHeader from './ui/SectionHeader';
import Icon from './ui/Icon';

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="scroll-mt-20 py-24 px-gutter bg-surface-container-low border-b-4 border-on-background"
    >
      <div className="max-w-container-max mx-auto">
        <SectionHeader
          badge="Investasi Kebahagiaan"
          title="PILIHAN PAKET ZOEJETON"
          description="Pilih paket terbaik yang sesuai dengan kebutuhan hari bahagia Anda."
          align="center"
          className="mb-20"
        />

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch pt-4">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`flex ${plan.featured ? 'md:-translate-y-4 md:scale-105 z-10' : ''}`}
            >
              <div
                className={`brutalist-card brutalist-card-hover w-full p-8 lg:p-10 flex flex-col justify-between relative ${
                  plan.featured ? 'bg-primary-container' : 'bg-surface'
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-secondary text-on-secondary px-5 py-1.5 font-label-bold text-xs uppercase tracking-widest brutalist-border rotate-[-2deg] whitespace-nowrap">
                    {plan.badge}
                  </div>
                )}

                <div className={plan.badge ? 'pt-2' : ''}>
                  <h3
                    className={`font-label-bold uppercase mb-2 tracking-wider ${
                      plan.featured ? 'text-primary font-black' : 'text-secondary'
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p className="text-xs text-on-surface-variant mb-6">{plan.description}</p>
                  <div className="flex flex-wrap items-baseline gap-1.5 mb-8">
                    <span
                      className={`font-display-lg text-3xl lg:text-display-md font-black leading-none whitespace-nowrap ${
                        plan.featured ? 'text-primary' : ''
                      }`}
                    >
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span
                        className={`font-label-bold text-xs uppercase whitespace-nowrap ${
                          plan.featured ? 'text-primary' : 'text-on-surface-variant'
                        }`}
                      >
                        {plan.period}
                      </span>
                    )}
                  </div>

                  <ul
                    className={`space-y-4 mb-10 border-t-2 pt-6 ${
                      plan.featured ? 'border-primary/20' : 'border-surface-container-highest'
                    }`}
                  >
                    {plan.features.map((item) => (
                      <li
                        key={item}
                        className={`flex items-center gap-3 font-body-md text-sm ${
                          plan.featured ? 'font-bold text-primary' : 'text-on-surface-variant'
                        }`}
                      >
                        <Icon
                          name="check_circle"
                          className={`w-5 h-5 ${plan.featured ? '' : 'text-secondary'}`}
                          strokeWidth={2.4}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#themes"
                  className={`w-full py-4 font-label-bold uppercase brutalist-btn text-sm font-bold text-center ${
                    plan.featured ? 'bg-primary text-on-primary' : 'bg-surface text-on-surface'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
