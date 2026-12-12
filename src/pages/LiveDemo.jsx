import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { parse } from 'yaml';

export default function LiveDemo() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [templates, setTemplates] = useState([]);
  const [activeTemplate, setActiveTemplate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deviceView, setDeviceView] = useState('mobile'); // 'mobile' | 'desktop'

  useEffect(() => {
    fetch('/data/templates.yml')
      .then(res => res.text())
      .then(text => {
        const data = parse(text);
        if (data && data.templates) {
          setTemplates(data.templates);
          
          // Set active template based on URL param or default to first
          const current = data.templates.find(t => t.id === id);
          if (current) {
            setActiveTemplate(current);
          } else if (data.templates.length > 0) {
            setActiveTemplate(data.templates[0]);
            navigate(`/demo/${data.templates[0].id}`, { replace: true });
          }
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Error loading templates:", err);
        setLoading(false);
      });
  }, [id, navigate]);

  const handleTemplateChange = (template) => {
    setActiveTemplate(template);
    navigate(`/demo/${template.id}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="font-display-lg text-2xl uppercase animate-pulse">Loading Demo...</div>
      </div>
    );
  }

  if (!activeTemplate) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center flex-col gap-4">
        <div className="font-display-lg text-2xl uppercase">Template tidak ditemukan</div>
        <button 
          onClick={() => navigate('/')}
          className="px-6 py-3 bg-primary text-white font-label-bold uppercase brutalist-border"
        >
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex flex-col bg-surface overflow-hidden">
      {/* Topbar */}
      <header className="h-16 bg-surface border-b-4 border-on-background flex items-center justify-between px-4 z-10 shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/')}
            className="w-10 h-10 flex items-center justify-center brutalist-border bg-surface hover:bg-primary-container transition-colors"
            title="Kembali ke Beranda"
          >
            <span className="material-symbols-outlined font-black">close</span>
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
            onClick={() => setDeviceView('mobile')}
            className={`w-10 h-8 flex items-center justify-center transition-colors ${deviceView === 'mobile' ? 'bg-primary text-white border-2 border-on-background' : 'hover:bg-surface-container-highest text-on-surface-variant'}`}
            title="Mobile View"
          >
            <span className="material-symbols-outlined text-sm">smartphone</span>
          </button>
          <button 
            onClick={() => setDeviceView('desktop')}
            className={`w-10 h-8 flex items-center justify-center transition-colors ${deviceView === 'desktop' ? 'bg-primary text-white border-2 border-on-background' : 'hover:bg-surface-container-highest text-on-surface-variant'}`}
            title="Desktop View"
          >
            <span className="material-symbols-outlined text-sm">desktop_windows</span>
          </button>
        </div>

        {/* Template Selector (Dropdown on mobile, Select on Desktop) */}
        <div className="flex items-center gap-4">
          <div className="relative group hidden md:block">
            <select 
              value={activeTemplate.id}
              onChange={(e) => handleTemplateChange(templates.find(t => t.id === e.target.value))}
              className="appearance-none bg-surface brutalist-border font-label-bold uppercase text-xs px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
            >
              {templates.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
            <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-sm font-black">
              expand_more
            </span>
          </div>
          
          <button className="px-4 py-2 bg-on-background text-surface font-label-bold text-xs uppercase brutalist-border hover:bg-primary hover:text-on-primary transition-all hidden sm:block">
            Pesan Desain Ini
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full bg-surface-container-low flex items-center justify-center overflow-hidden relative p-4">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#1A1A1A_1px,transparent_1px)] [background-size:20px_20px] opacity-5 pointer-events-none" />
        
        {/* Iframe Container */}
        <div 
          className={`relative transition-all duration-500 ease-[cubic-bezier(0.85,0,0.15,1)] flex items-center justify-center ${
            deviceView === 'mobile' 
              ? 'w-[375px] h-[812px] max-h-full shadow-2xl rounded-[3rem] p-3 bg-on-background border-4 border-on-background ring-8 ring-surface/50' 
              : 'w-full h-full max-w-6xl brutalist-border shadow-[8px_8px_0_rgba(0,0,0,0.1)] bg-surface'
          }`}
        >
          {/* Mobile Notch (only visible in mobile view) */}
          {deviceView === 'mobile' && (
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-on-background rounded-b-2xl z-20 flex justify-center items-end pb-1.5">
              <div className="w-12 h-1.5 bg-surface/20 rounded-full"></div>
            </div>
          )}

          <div className={`w-full h-full relative overflow-hidden bg-white ${deviceView === 'mobile' ? 'rounded-[2rem]' : ''}`}>
            {activeTemplate.demoUrl ? (
              <iframe 
                src={activeTemplate.demoUrl}
                title={`Live Demo - ${activeTemplate.name}`}
                className="w-full h-full border-none bg-white"
                loading="lazy"
                sandbox="allow-scripts allow-same-origin"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-center p-8 bg-surface-container-lowest">
                <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4 opacity-50">
                  web
                </span>
                <h3 className="font-headline-md text-xl font-bold uppercase mb-2">Demo Tidak Tersedia</h3>
                <p className="text-sm font-body-md text-on-surface-variant max-w-sm">
                  URL live demo untuk template ini belum diatur.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Template Selector (Bottom Bar) */}
      <div className="md:hidden h-16 bg-surface border-t-4 border-on-background flex items-center px-4 shrink-0 overflow-x-auto gap-2">
        {templates.map(t => (
          <button
            key={t.id}
            onClick={() => handleTemplateChange(t)}
            className={`whitespace-nowrap px-4 py-2 font-label-bold text-xs uppercase brutalist-border transition-colors ${
              activeTemplate.id === t.id ? 'bg-primary text-white' : 'bg-surface hover:bg-primary-container'
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>
    </div>
  );
}
