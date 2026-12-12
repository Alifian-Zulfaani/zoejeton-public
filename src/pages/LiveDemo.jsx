import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TEMPLATES } from '../data/templates';
import PhoneFrame from '../components/ui/PhoneFrame';
import StatusState from '../components/ui/StatusState';
import Icon from '../components/ui/Icon';

export default function LiveDemo() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [deviceView, setDeviceView] = useState('mobile'); // 'mobile' | 'desktop'

  const activeTemplate = useMemo(() => {
    if (TEMPLATES.length === 0) return null;
    return TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
  }, [id]);

  useEffect(() => {
    if (TEMPLATES.length > 0 && !TEMPLATES.some((t) => t.id === id)) {
      navigate(`/demo/${TEMPLATES[0].id}`, { replace: true });
    }
  }, [id, navigate]);

  const handleTemplateChange = (template) => {
    if (!template) return;
    navigate(`/demo/${template.id}`);
  };

  if (!activeTemplate) {
    return (
      <StatusState
        title="Template tidak ditemukan"
        actionLabel="Kembali ke Beranda"
        onAction={() => navigate('/')}
      />
    );
  }

  const iframeContent = activeTemplate.demoUrl ? (
    <iframe
      src={activeTemplate.demoUrl}
      title={`Live Demo - ${activeTemplate.name}`}
      className="w-full h-full border-none bg-white"
      loading="lazy"
      sandbox="allow-scripts allow-same-origin"
    />
  ) : (
    <div className="w-full h-full flex flex-col items-center justify-center text-center p-8 bg-surface-container-lowest">
      <Icon name="web" className="w-16 h-16 text-on-surface-variant mb-4 opacity-50" strokeWidth={1.6} />
      <h2 className="font-headline-md text-xl font-bold uppercase mb-2">Demo Tidak Tersedia</h2>
      <p className="text-sm font-body-md text-on-surface-variant max-w-sm">
        URL live demo untuk template ini belum diatur.
      </p>
    </div>
  );

  return (
    <div className="h-screen w-full flex flex-col bg-surface overflow-hidden">
      {/* Topbar */}
      <header className="h-16 bg-surface border-b-4 border-on-background flex items-center justify-between px-4 z-10 shrink-0">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="w-10 h-10 flex items-center justify-center brutalist-border bg-surface hover:bg-primary-container transition-colors"
            title="Kembali ke Beranda"
            aria-label="Kembali ke Beranda"
          >
            <Icon name="close" className="w-5 h-5" strokeWidth={2.8} />
          </button>
          <div className="hidden md:block">
            <h1 className="font-headline-md text-xl uppercase font-black tracking-wide">
              {activeTemplate.name}
            </h1>
            <p className="text-xs font-label-bold text-on-surface-variant uppercase">
              Live Preview
            </p>
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-2 bg-surface-container-low p-1 brutalist-border">
          <button
            type="button"
            onClick={() => setDeviceView('mobile')}
            className={`w-10 h-8 flex items-center justify-center transition-colors ${
              deviceView === 'mobile'
                ? 'bg-primary text-white border-2 border-on-background'
                : 'hover:bg-surface-container-highest text-on-surface-variant'
            }`}
            title="Mobile View"
            aria-label="Tampilan Mobile"
          >
            <Icon name="smartphone" className="w-4 h-4" strokeWidth={2.2} />
          </button>
          <button
            type="button"
            onClick={() => setDeviceView('desktop')}
            className={`w-10 h-8 flex items-center justify-center transition-colors ${
              deviceView === 'desktop'
                ? 'bg-primary text-white border-2 border-on-background'
                : 'hover:bg-surface-container-highest text-on-surface-variant'
            }`}
            title="Desktop View"
            aria-label="Tampilan Desktop"
          >
            <Icon name="desktop_windows" className="w-4 h-4" strokeWidth={2.2} />
          </button>
        </div>

        {/* Template Selector (Desktop) & CTA */}
        <div className="flex items-center gap-4">
          <div className="relative group hidden md:block">
            <select
              value={activeTemplate.id}
              onChange={(e) =>
                handleTemplateChange(TEMPLATES.find((t) => t.id === e.target.value))
              }
              aria-label="Pilih Template"
              className="appearance-none bg-surface brutalist-border font-label-bold uppercase text-xs px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
            >
              {TEMPLATES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
            <Icon
              name="expand_more"
              className="w-4 h-4 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={2.8}
            />
          </div>

          <button
            type="button"
            onClick={() => navigate('/#pricing')}
            className="px-4 py-2 bg-on-background text-surface font-label-bold text-xs uppercase brutalist-border hover:bg-primary hover:text-on-primary transition-all hidden sm:block"
          >
            Pesan Desain Ini
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full bg-surface-container-low flex items-center justify-center overflow-hidden relative p-4">
        <div className="absolute inset-0 bg-[radial-gradient(#1A1A1A_1px,transparent_1px)] [background-size:20px_20px] opacity-5 pointer-events-none" />

        {deviceView === 'mobile' ? (
          <PhoneFrame
            className="w-[375px] h-[812px] max-h-full shadow-2xl rounded-[3rem] p-3 ring-8 ring-surface/50 transition-all duration-500 ease-[cubic-bezier(0.85,0,0.15,1)]"
            screenClassName="bg-white rounded-[2rem]"
            notchIndicatorClassName="bg-surface/20"
          >
            {iframeContent}
          </PhoneFrame>
        ) : (
          <div className="relative w-full h-full max-w-6xl brutalist-border shadow-[8px_8px_0_rgba(0,0,0,0.1)] bg-surface transition-all duration-500 ease-[cubic-bezier(0.85,0,0.15,1)] overflow-hidden">
            {iframeContent}
          </div>
        )}
      </main>

      {/* Mobile Template Selector (Bottom Bar) */}
      <div className="md:hidden h-16 bg-surface border-t-4 border-on-background flex items-center px-4 shrink-0 overflow-x-auto gap-2">
        {TEMPLATES.map((t) => (
          <button
            type="button"
            key={t.id}
            onClick={() => handleTemplateChange(t)}
            className={`whitespace-nowrap px-4 py-2 font-label-bold text-xs uppercase brutalist-border transition-colors ${
              activeTemplate.id === t.id
                ? 'bg-primary text-white'
                : 'bg-surface hover:bg-primary-container'
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>
    </div>
  );
}
