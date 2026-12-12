import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TEMPLATES } from '../data/templates';
import SectionHeader from './ui/SectionHeader';
import Icon from './ui/Icon';

export default function Themes() {
  const [selectedTheme, setSelectedTheme] = useState(0);
  const navigate = useNavigate();

  const handleCycleTheme = (direction) => {
    setSelectedTheme((prev) => (prev + direction + TEMPLATES.length) % TEMPLATES.length);
  };

  return (
    <section
      id="themes"
      className="scroll-mt-20 py-24 bg-surface px-gutter border-b-4 border-on-background"
    >
      <div className="max-w-container-max mx-auto">
        <SectionHeader
          badge="Galeri Desain"
          badgeClassName="bg-secondary text-on-secondary"
          title="PILIHAN TEMA TERBAIK"
          description="Pilih dari katalog tema undangan digital premium kami. Setiap tema dirancang khusus agar tampil menakjubkan di semua perangkat."
          descriptionClassName="mt-4"
          action={
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => handleCycleTheme(-1)}
                aria-label="Tema sebelumnya"
                className="w-12 h-12 bg-surface brutalist-border flex items-center justify-center hover:bg-primary-container transition-colors active:translate-x-[2px] active:translate-y-[2px]"
              >
                <Icon name="arrow_back" className="w-5 h-5" strokeWidth={2.6} />
              </button>
              <button
                type="button"
                onClick={() => handleCycleTheme(1)}
                aria-label="Tema berikutnya"
                className="w-12 h-12 bg-primary-container brutalist-border flex items-center justify-center hover:bg-primary hover:text-white transition-colors active:translate-x-[2px] active:translate-y-[2px]"
              >
                <Icon name="arrow_forward" className="w-5 h-5" strokeWidth={2.6} />
              </button>
            </div>
          }
        />

        {/* Themes Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          {TEMPLATES.map((theme, index) => (
            <article
              key={theme.id}
              className={`brutalist-card brutalist-card-hover bg-surface-container-low p-6 flex flex-col justify-between transition-all ${
                selectedTheme === index ? 'border-primary ring-2 ring-primary bg-surface' : ''
              }`}
            >
              {/* Theme Mockup Card Preview */}
              <div
                className={`w-full aspect-[4/3] ${theme.bg} brutalist-border p-4 flex flex-col justify-between items-center relative overflow-hidden mb-6`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(#1A1A1A_1px,transparent_1px)] [background-size:12px_12px] opacity-10" />

                <div className="w-full flex justify-between items-center z-10">
                  <span className="text-[8px] font-label-bold px-2 py-0.5 bg-white/90 text-on-background brutalist-border scale-90">
                    ZOEJETON.COM
                  </span>
                  <Icon name="favorite" className="w-4 h-4 text-on-background/70" />
                </div>

                <div className="text-center z-10">
                  <p
                    className={`text-[10px] uppercase tracking-widest ${theme.textColor} font-label-bold`}
                  >
                    The Wedding of
                  </p>
                  <p
                    className={`text-xl md:text-2xl mt-1 font-bold ${theme.textColor} ${theme.fontStyle}`}
                  >
                    {theme.previewText}
                  </p>
                </div>

                <div className="w-full flex justify-center z-10">
                  <button
                    type="button"
                    onClick={() => navigate(`/demo/${theme.id}`)}
                    className={`px-4 py-1.5 ${theme.accentBg} ${theme.accentText} text-[9px] font-label-bold brutalist-border scale-90 hover:scale-100 transition-transform`}
                  >
                    LIHAT LIVE DEMO
                  </button>
                </div>
              </div>

              {/* Theme Meta Details */}
              <div className="space-y-4 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-primary-container text-primary font-label-bold text-[10px] px-2.5 py-1 uppercase tracking-wide">
                      {theme.tag}
                    </span>
                  </div>
                  <h3 className="font-headline-md text-2xl uppercase font-black text-on-surface">
                    {theme.name}
                  </h3>
                  <p className="font-body-md text-sm text-on-surface-variant leading-relaxed mt-2">
                    {theme.desc}
                  </p>
                </div>

                <div className="pt-4 flex items-center justify-between border-t-2 border-surface-container-highest">
                  <button
                    type="button"
                    onClick={() => setSelectedTheme(index)}
                    className="font-label-bold text-xs text-on-surface-variant hover:text-primary transition-colors"
                  >
                    {selectedTheme === index ? 'Tema Dipilih' : 'Tandai Tema'}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate(`/demo/${theme.id}`)}
                    className="px-4 py-2 bg-on-background text-surface font-label-bold text-xs uppercase brutalist-border hover:bg-primary hover:text-on-primary transition-all"
                  >
                    Pilih Desain
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
