import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTemplates } from '../hooks/useTemplates';
import SectionHeader from './ui/SectionHeader';
import StatusState from './ui/StatusState';

export default function Themes() {
  const [selectedTheme, setSelectedTheme] = useState(0);
  const { templates: themes, loading, error } = useTemplates();
  const navigate = useNavigate();

  const handleCycleTheme = (direction) => {
    if (themes.length === 0) return;
    setSelectedTheme((prev) => (prev + direction + themes.length) % themes.length);
  };

  if (loading) {
    return (
      <section id="themes" className="bg-surface px-gutter border-b-4 border-on-background">
        <StatusState title="Loading Themes..." loading fullScreen={false} />
      </section>
    );
  }

  if (error) {
    return (
      <section id="themes" className="bg-surface px-gutter border-b-4 border-on-background">
        <StatusState
          title="Gagal Memuat Tema"
          description="Terjadi kendala saat mengambil daftar tema. Silakan muat ulang halaman."
          fullScreen={false}
        />
      </section>
    );
  }

  return (
    <section id="themes" className="py-24 bg-surface px-gutter border-b-4 border-on-background">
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
                <span className="material-symbols-outlined font-black">arrow_back</span>
              </button>
              <button
                type="button"
                onClick={() => handleCycleTheme(1)}
                aria-label="Tema berikutnya"
                className="w-12 h-12 bg-primary-container brutalist-border flex items-center justify-center hover:bg-primary hover:text-white transition-colors active:translate-x-[2px] active:translate-y-[2px]"
              >
                <span className="material-symbols-outlined font-black">arrow_forward</span>
              </button>
            </div>
          }
        />

        {/* Themes Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          {themes.map((theme, index) => (
            <div
              key={theme.id || index}
              onClick={() => setSelectedTheme(index)}
              className={`brutalist-card brutalist-card-hover bg-surface-container-low p-6 cursor-pointer flex flex-col justify-between transition-all ${
                selectedTheme === index ? 'border-primary ring-2 ring-primary bg-surface' : ''
              }`}
            >
              {/* Theme Mockup Card Preview */}
              <div
                className={`w-full aspect-[4/3] ${theme.bg} brutalist-border p-4 flex flex-col justify-between items-center relative overflow-hidden mb-6`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(#1A1A1A_1px,transparent_1px)] [background-size:12px_12px] opacity-10" />

                <div className="w-full flex justify-between items-center z-10">
                  <span className="text-[8px] font-label-bold px-2 py-0.5 bg-white/80 brutalist-border scale-90">
                    ZOEJETON.COM
                  </span>
                  <span className="material-symbols-outlined text-sm font-black text-on-background/60">
                    favorite
                  </span>
                </div>

                <div className="text-center z-10">
                  <p
                    className={`text-[9px] uppercase tracking-widest ${theme.textColor} opacity-80 font-label-bold`}
                  >
                    The Wedding of
                  </p>
                  <h4
                    className={`text-xl md:text-2xl mt-1 font-bold ${theme.textColor} ${theme.fontStyle}`}
                  >
                    {theme.previewText}
                  </h4>
                </div>

                <div className="w-full flex justify-center z-10">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/demo/${theme.id}`);
                    }}
                    className={`px-4 py-1.5 ${theme.accentBg} ${theme.accentText} text-[8px] font-label-bold brutalist-border scale-90 hover:scale-100 transition-transform`}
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
                  <span className="font-label-bold text-xs text-on-surface-variant">
                    Rekomendasi Tema
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/demo/${theme.id}`);
                    }}
                    className="px-4 py-2 bg-on-background text-surface font-label-bold text-xs uppercase brutalist-border hover:bg-primary hover:text-on-primary transition-all"
                  >
                    Pilih Desain
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
