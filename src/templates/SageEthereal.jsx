import { useState } from 'react';

export default function SageEthereal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#E2ECD9] text-[#1C3A27] font-serif flex flex-col items-center w-full max-w-full overflow-x-hidden scrollbar-hide">
      
      {/* Cover Section (Always Visible Initially) */}
      <section className={`w-full min-h-screen flex flex-col items-center justify-center p-8 text-center transition-all duration-1000 ${isOpen ? 'opacity-0 h-0 overflow-hidden absolute pointer-events-none' : 'opacity-100 relative'}`}>
        <div className="max-w-md w-full border-2 border-[#1C3A27] p-8 bg-white/40 backdrop-blur-sm rounded-t-full pt-16 pb-12 shadow-lg">
          <p className="text-sm tracking-[0.2em] uppercase mb-4 opacity-80">The Wedding Of</p>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 italic">Ariya & Kirana</h1>
          <p className="text-lg mb-8 opacity-90">Sabtu, 24 Agustus 2026</p>
          <div className="w-full h-px bg-[#1C3A27] mb-8 opacity-30"></div>
          <p className="text-sm leading-relaxed mb-8 px-4 opacity-80">
            Kepada Yth. Bapak/Ibu/Saudara/i
          </p>
          <button 
            onClick={() => setIsOpen(true)}
            className="px-8 py-3 bg-[#1C3A27] text-white tracking-widest text-xs uppercase hover:bg-opacity-90 transition-all rounded-full shadow-md animate-pulse"
          >
            Buka Undangan
          </button>
        </div>
      </section>

      {/* Main Content (Revealed after opening) */}
      <div className={`w-full max-w-md mx-auto transition-opacity duration-1000 ${isOpen ? 'opacity-100 block' : 'opacity-0 hidden'}`}>
        
        {/* Greeting Section */}
        <section className="py-20 px-8 text-center bg-white/30">
          <img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80" alt="Wedding Floral" className="w-32 h-32 object-cover rounded-full mx-auto mb-8 border-4 border-[#1C3A27] shadow-sm" />
          <h2 className="text-2xl font-bold mb-4">Assalamu'alaikum Wr. Wb.</h2>
          <p className="text-sm leading-loose opacity-80 mb-6">
            Maha Suci Allah yang telah menciptakan makhluk-Nya berpasang-pasangan. Ya Allah perkenankanlah kami merangkaikan kasih sayang yang Kau ciptakan di antara kami.
          </p>
          <p className="text-xs italic opacity-70">
            "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya..." <br /> (QS. Ar-Rum: 21)
          </p>
        </section>

        {/* Couple Section */}
        <section className="py-20 px-8 text-center">
          <div className="mb-12">
            <div className="w-40 h-40 mx-auto mb-4 overflow-hidden rounded-t-full border-2 border-[#1C3A27] p-1">
              <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80" alt="Groom" className="w-full h-full object-cover rounded-t-full" />
            </div>
            <h3 className="text-3xl font-bold mb-2">Ariya Pratama</h3>
            <p className="text-sm opacity-80">Putra dari Bpk. Budi Pratama <br/> & Ibu Siti Aminah</p>
            <a href="#" className="inline-block mt-4 text-[#1C3A27] opacity-60 hover:opacity-100"><span className="material-symbols-outlined text-xl">photo_camera</span></a>
          </div>

          <div className="text-4xl font-light italic opacity-50 mb-12">&</div>

          <div>
            <div className="w-40 h-40 mx-auto mb-4 overflow-hidden rounded-t-full border-2 border-[#1C3A27] p-1">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" alt="Bride" className="w-full h-full object-cover rounded-t-full" />
            </div>
            <h3 className="text-3xl font-bold mb-2">Kirana Larasati</h3>
            <p className="text-sm opacity-80">Putri dari Bpk. Anton Larasati <br/> & Ibu Maria Susanti</p>
            <a href="#" className="inline-block mt-4 text-[#1C3A27] opacity-60 hover:opacity-100"><span className="material-symbols-outlined text-xl">photo_camera</span></a>
          </div>
        </section>

        {/* Event Section */}
        <section className="py-20 px-8 bg-[#1C3A27] text-white text-center rounded-t-[3rem]">
          <h2 className="text-3xl font-bold mb-12 tracking-wider uppercase">Jadwal Acara</h2>
          
          <div className="mb-16 bg-white/10 p-6 rounded-2xl backdrop-blur-sm">
            <h3 className="text-xl font-bold mb-4 uppercase tracking-widest border-b border-white/20 pb-4">Akad Nikah</h3>
            <p className="text-lg font-bold mb-2">Sabtu, 24 Agustus 2026</p>
            <p className="text-sm mb-4 opacity-80">Pukul 08.00 WIB - Selesai</p>
            <p className="text-sm leading-relaxed">
              <strong>Masjid Agung Al-Akbar</strong><br/>
              Jl. Masjid Al-Akbar Timur No.1, Surabaya
            </p>
          </div>

          <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm">
            <h3 className="text-xl font-bold mb-4 uppercase tracking-widest border-b border-white/20 pb-4">Resepsi</h3>
            <p className="text-lg font-bold mb-2">Sabtu, 24 Agustus 2026</p>
            <p className="text-sm mb-4 opacity-80">Pukul 11.00 WIB - 14.00 WIB</p>
            <p className="text-sm leading-relaxed">
              <strong>Grand City Convention Hall</strong><br/>
              Jl. Walikota Mustajab No.1, Surabaya
            </p>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-20 px-8 text-center">
          <h2 className="text-3xl font-bold mb-8 tracking-wider">Lokasi Acara</h2>
          <div className="w-full h-64 bg-gray-200 rounded-2xl overflow-hidden mb-6 border-4 border-white shadow-lg">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.69197707411!2d112.74732121477508!3d-7.275038594749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fbf43b715699%3A0x8849b28fa5abcf93!2sGrand%20City%20Mall%20Surabaya!5e0!3m2!1sen!2sid!4v1650000000000!5m2!1sen!2sid" 
              width="100%" 
              height="100%" 
              style={{border:0}} 
              allowFullScreen="" 
              loading="lazy"
              title="Map Location"
            ></iframe>
          </div>
          <a href="#" className="inline-block px-8 py-3 bg-[#1C3A27] text-white tracking-widest text-xs uppercase hover:bg-opacity-90 transition-all rounded-full shadow-md">
            Buka di Google Maps
          </a>
        </section>

        {/* Closing Section */}
        <section className="py-20 px-8 text-center bg-white/30 border-t border-[#1C3A27]/20">
          <h2 className="text-2xl font-bold mb-6">Terima Kasih</h2>
          <p className="text-sm leading-loose opacity-80 mb-8">
            Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.
          </p>
          <p className="text-lg font-bold mb-2 italic">Ariya & Kirana</p>
          <p className="text-xs opacity-60 uppercase tracking-widest mt-8 border-t border-[#1C3A27]/20 pt-4">Made with Zoe Jeton</p>
        </section>
      </div>
    </div>
  );
}
