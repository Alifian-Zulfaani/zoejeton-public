import { useState } from 'react';

export default function ChampagneRoyal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF3DD] text-[#665511] font-serif flex flex-col items-center w-full max-w-full overflow-x-hidden scrollbar-hide selection:bg-[#D4AF37] selection:text-white relative">
      
      {/* Decorative Global Borders */}
      <div className="fixed inset-4 border-2 border-[#D4AF37] opacity-40 pointer-events-none z-0"></div>
      <div className="fixed inset-6 border border-[#D4AF37] opacity-20 pointer-events-none z-0"></div>

      {/* Cover Section */}
      <section className={`w-full min-h-screen flex flex-col items-center justify-center p-8 transition-all duration-1000 z-10 ${isOpen ? 'opacity-0 h-0 overflow-hidden absolute pointer-events-none' : 'opacity-100 relative'}`}>
        <div className="relative flex flex-col items-center text-center max-w-md w-full bg-[#FAF3DD]/90 backdrop-blur-md p-12 border border-[#D4AF37]/50 shadow-2xl">
          <div className="w-20 h-20 border border-[#D4AF37] rounded-full flex items-center justify-center mb-8 shadow-inner bg-[#FAF3DD]">
            <span className="font-bold text-2xl italic text-[#D4AF37]">R&S</span>
          </div>
          
          <p className="tracking-[0.4em] text-xs uppercase mb-6 text-[#D4AF37] font-bold">Pernikahan</p>
          <h1 className="text-5xl md:text-6xl italic mb-8 text-[#665511] font-light">Rama & Shinta</h1>
          
          <div className="flex items-center gap-4 mb-8 text-[#D4AF37]">
            <div className="h-px w-8 md:w-12 bg-[#D4AF37]"></div>
            <span className="italic text-lg text-[#665511]">Minggu, 15 Nov 2026</span>
            <div className="h-px w-8 md:w-12 bg-[#D4AF37]"></div>
          </div>
          
          <p className="text-sm leading-loose mb-12 opacity-80">
            Sebuah kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.
          </p>
          
          <button 
            onClick={() => setIsOpen(true)}
            className="px-8 py-3 bg-transparent border border-[#D4AF37] text-[#665511] tracking-widest text-xs uppercase hover:bg-[#D4AF37] hover:text-white transition-all shadow-sm"
          >
            Buka Undangan
          </button>
        </div>
      </section>

      {/* Main Content */}
      <div className={`w-full max-w-md mx-auto transition-opacity duration-1000 z-10 bg-[#FAF3DD] ${isOpen ? 'opacity-100 block' : 'opacity-0 hidden'}`}>
        
        {/* Quote Section */}
        <section className="py-24 px-8 text-center relative">
          <div className="text-4xl text-[#D4AF37] mb-6 opacity-50">❦</div>
          <p className="text-sm leading-loose italic mb-8 opacity-80">
            "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang..."
          </p>
          <p className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold">(QS. Ar-Rum: 21)</p>
        </section>

        {/* Couple Section */}
        <section className="py-20 px-8 text-center bg-white/40 border-y border-[#D4AF37]/30 shadow-inner">
          <h2 className="text-2xl italic text-[#D4AF37] mb-16">Sang Mempelai</h2>
          
          <div className="mb-16">
            <div className="w-48 h-64 mx-auto mb-6 p-2 border border-[#D4AF37] rounded-t-full shadow-lg bg-white relative">
              <div className="absolute inset-1 border border-[#D4AF37] opacity-30 rounded-t-full pointer-events-none"></div>
              <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80" alt="Groom" className="w-full h-full object-cover rounded-t-full sepia-[0.3]" />
            </div>
            <h3 className="text-3xl italic mb-2">Rama Pradita</h3>
            <p className="text-xs uppercase tracking-widest opacity-70 leading-loose">Putra dari Keluarga <br/> Bpk. Hermawan & Ibu Lestari</p>
          </div>

          <div className="text-4xl italic text-[#D4AF37] opacity-60 mb-16">&</div>

          <div className="mb-8">
            <div className="w-48 h-64 mx-auto mb-6 p-2 border border-[#D4AF37] rounded-t-full shadow-lg bg-white relative">
              <div className="absolute inset-1 border border-[#D4AF37] opacity-30 rounded-t-full pointer-events-none"></div>
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" alt="Bride" className="w-full h-full object-cover rounded-t-full sepia-[0.3]" />
            </div>
            <h3 className="text-3xl italic mb-2">Shinta Ayu</h3>
            <p className="text-xs uppercase tracking-widest opacity-70 leading-loose">Putri dari Keluarga <br/> Bpk. Kusuma & Ibu Dewi</p>
          </div>
        </section>

        {/* Event Details Section */}
        <section className="py-24 px-8 text-center">
          <h2 className="text-2xl italic text-[#D4AF37] mb-16">Rangkaian Acara</h2>

          <div className="mb-16 relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 h-full w-px bg-[#D4AF37]/30"></div>
            
            <div className="bg-white/80 p-8 border border-[#D4AF37]/50 shadow-md relative z-10 mb-12">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FAF3DD] px-4 text-[#D4AF37]">
                <span className="material-symbols-outlined">favorite</span>
              </div>
              <h3 className="text-xl uppercase tracking-widest mb-4 font-bold text-[#D4AF37]">Akad Nikah</h3>
              <p className="italic text-lg mb-4 border-b border-[#D4AF37]/20 pb-4">Minggu, 15 Nov 2026</p>
              <p className="text-sm uppercase tracking-widest mb-6 opacity-70">08:00 WIB - Selesai</p>
              <p className="text-sm leading-loose">
                <strong>Masjid Istiqlal</strong><br/>
                Jl. Taman Wijaya Kusuma, Jakarta Pusat
              </p>
            </div>

            <div className="bg-white/80 p-8 border border-[#D4AF37]/50 shadow-md relative z-10">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FAF3DD] px-4 text-[#D4AF37]">
                <span className="material-symbols-outlined">celebration</span>
              </div>
              <h3 className="text-xl uppercase tracking-widest mb-4 font-bold text-[#D4AF37]">Resepsi</h3>
              <p className="italic text-lg mb-4 border-b border-[#D4AF37]/20 pb-4">Minggu, 15 Nov 2026</p>
              <p className="text-sm uppercase tracking-widest mb-6 opacity-70">11:00 WIB - 14:00 WIB</p>
              <p className="text-sm leading-loose">
                <strong>The Ritz-Carlton Jakarta</strong><br/>
                Pacific Place, SCBD, Jakarta Selatan
              </p>
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section className="py-24 px-8 text-center bg-white/40 border-y border-[#D4AF37]/30">
          <h2 className="text-2xl italic text-[#D4AF37] mb-8">Peta Lokasi</h2>
          <div className="w-full h-72 border border-[#D4AF37] p-2 bg-white shadow-lg mb-8">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.272186718037!2d106.80738091476906!3d-6.22780189549174!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f15a396264fd%3A0xc6fb0e0609355153!2sThe%20Ritz-Carlton%20Jakarta%2C%20Pacific%20Place!5e0!3m2!1sen!2sid!4v1650000000000!5m2!1sen!2sid" 
              width="100%" 
              height="100%" 
              style={{border:0}} 
              allowFullScreen="" 
              loading="lazy"
              className="sepia-[0.2]"
              title="Map Location"
            ></iframe>
          </div>
          <button className="px-8 py-3 bg-[#D4AF37] text-white tracking-widest text-xs uppercase hover:bg-[#665511] transition-all shadow-md">
            Petunjuk Arah
          </button>
        </section>

        {/* Closing Section */}
        <section className="py-32 px-8 text-center">
          <div className="w-16 h-16 border border-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner bg-white">
            <span className="font-bold text-xl italic text-[#D4AF37]">R&S</span>
          </div>
          <h2 className="text-3xl italic mb-6">Terima Kasih</h2>
          <p className="text-sm leading-loose opacity-80 mb-12">
            Doa restu Anda merupakan karunia terindah bagi kami.
          </p>
          <div className="h-px w-24 bg-[#D4AF37]/50 mx-auto mb-8"></div>
          <p className="text-xs uppercase tracking-widest opacity-60">Zoe Jeton Digital Invitation</p>
        </section>

      </div>
    </div>
  );
}
