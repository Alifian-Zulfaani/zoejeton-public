import InvitationShell from '../components/templates/InvitationShell';
import MapEmbed from '../components/templates/MapEmbed';

export default function TerracottaBold() {
  return (
    <InvitationShell
      className="bg-[#F2DDD9] text-[#8B3C2A] font-sans selection:bg-[#8B3C2A] selection:text-[#F2DDD9]"
      renderCover={({ openInvitation }) => (
        <div className="w-full max-w-md border-8 border-[#8B3C2A] bg-[#F2DDD9] p-8 shadow-[12px_12px_0_#8B3C2A] transform transition-transform hover:-translate-y-2 hover:shadow-[16px_16px_0_#8B3C2A]">
          <div className="border-b-4 border-[#8B3C2A] pb-4 mb-8">
            <p className="font-black uppercase tracking-widest text-sm">Wedding Invitation</p>
          </div>
          <h1 className="text-6xl md:text-7xl font-black uppercase leading-none mb-4">
            Dani <br /> & Sara
          </h1>
          <p className="font-bold text-2xl uppercase mb-8 border-l-4 border-[#8B3C2A] pl-4">
            12 . 10 . 2026
          </p>
          <div className="bg-[#8B3C2A] text-[#F2DDD9] p-4 font-bold uppercase text-center mb-8 tracking-widest">
            You are invited
          </div>
          <button
            type="button"
            onClick={openInvitation}
            className="w-full py-4 border-4 border-[#8B3C2A] font-black uppercase tracking-widest hover:bg-[#8B3C2A] hover:text-[#F2DDD9] transition-colors active:translate-y-1 active:translate-x-1 active:shadow-none"
          >
            Open Details
          </button>
        </div>
      )}
    >
      {/* Quote Section */}
      <section className="py-24 px-8 border-b-8 border-[#8B3C2A]">
        <div className="border-l-8 border-[#8B3C2A] pl-6 py-2">
          <h2 className="text-3xl font-black uppercase mb-4">
            THE
            <br />
            BEGINNING
          </h2>
          <p className="font-bold text-lg leading-relaxed mb-4">
            "Love does not consist of gazing at each other, but in looking outward together in the
            same direction."
          </p>
          <p className="font-black uppercase tracking-widest text-sm">— Antoine de Saint-Exupéry</p>
        </div>
      </section>

      {/* Couple Section */}
      <section className="py-24 px-8 border-b-8 border-[#8B3C2A]">
        <h2 className="text-4xl font-black uppercase text-center mb-16 border-4 border-[#8B3C2A] py-4 bg-[#8B3C2A] text-[#F2DDD9] shadow-[8px_8px_0_#8B3C2A]">
          THE COUPLE
        </h2>

        <div className="mb-16 relative">
          <div className="absolute -inset-2 border-4 border-[#8B3C2A] translate-x-4 translate-y-4" />
          <img
            src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80"
            alt="Dani Kusuma"
            width="600"
            height="600"
            loading="lazy"
            className="w-full aspect-square object-cover relative z-10 border-4 border-[#8B3C2A] grayscale hover:grayscale-0 transition-all duration-500"
          />
          <div className="mt-8 relative z-10 bg-[#F2DDD9] border-4 border-[#8B3C2A] p-4 text-center">
            <h3 className="text-3xl font-black uppercase mb-2">Dani Kusuma</h3>
            <p className="font-bold uppercase tracking-widest text-xs">
              Son of Mr. Anton & Mrs. Rini
            </p>
          </div>
        </div>

        <div className="text-center text-6xl font-black mb-16">AND</div>

        <div className="relative">
          <div className="absolute -inset-2 border-4 border-[#8B3C2A] -translate-x-4 translate-y-4" />
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
            alt="Sara Wijaya"
            width="600"
            height="600"
            loading="lazy"
            className="w-full aspect-square object-cover relative z-10 border-4 border-[#8B3C2A] grayscale hover:grayscale-0 transition-all duration-500"
          />
          <div className="mt-8 relative z-10 bg-[#F2DDD9] border-4 border-[#8B3C2A] p-4 text-center">
            <h3 className="text-3xl font-black uppercase mb-2">Sara Wijaya</h3>
            <p className="font-bold uppercase tracking-widest text-xs">
              Daughter of Mr. Budi & Mrs. Dina
            </p>
          </div>
        </div>
      </section>

      {/* Event Details */}
      <section className="py-24 px-8 border-b-8 border-[#8B3C2A] bg-[#8B3C2A] text-[#F2DDD9]">
        <h2 className="text-4xl font-black uppercase text-center mb-16">THE DETAILS</h2>

        <div className="border-4 border-[#F2DDD9] p-6 mb-12 shadow-[8px_8px_0_#F2DDD9]">
          <h3 className="text-2xl font-black uppercase mb-4 border-b-4 border-[#F2DDD9] pb-2">
            HOLY MATRIMONY
          </h3>
          <p className="text-4xl font-black mb-2">12 OCT 2026</p>
          <p className="text-xl font-bold uppercase tracking-widest mb-6">08:00 AM</p>
          <p className="font-bold text-lg uppercase leading-tight">
            Gereja Katedral
            <br />
            Jakarta
          </p>
        </div>

        <div className="border-4 border-[#F2DDD9] p-6 shadow-[8px_8px_0_#F2DDD9]">
          <h3 className="text-2xl font-black uppercase mb-4 border-b-4 border-[#F2DDD9] pb-2">
            WEDDING RECEPTION
          </h3>
          <p className="text-4xl font-black mb-2">12 OCT 2026</p>
          <p className="text-xl font-bold uppercase tracking-widest mb-6">19:00 PM</p>
          <p className="font-bold text-lg uppercase leading-tight">
            Hotel Mulia Senayan
            <br />
            Jakarta
          </p>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-24 px-8 border-b-8 border-[#8B3C2A]">
        <h2 className="text-4xl font-black uppercase text-center mb-12 border-4 border-[#8B3C2A] py-4 bg-white shadow-[8px_8px_0_#8B3C2A]">
          LOCATION
        </h2>
        <MapEmbed
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.302324021235!2d106.797171114769!3d-6.223805995494!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f14ebb36f1c3%3A0x8e83fa990082fdb2!2sHotel%20Mulia%20Senayan%2C%20Jakarta!5e0!3m2!1sen!2sid!4v1650000000000!5m2!1sen!2sid"
          className="border-8 border-[#8B3C2A] bg-[#8B3C2A] p-2 mb-8 shadow-[12px_12px_0_#8B3C2A]"
          iframeClassName="grayscale"
          height="300"
          title="Lokasi Hotel Mulia Senayan"
        />
        <a
          href="https://maps.google.com/?q=Hotel+Mulia+Senayan+Jakarta"
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center w-full py-4 bg-[#8B3C2A] text-[#F2DDD9] font-black uppercase tracking-widest border-4 border-[#8B3C2A] hover:bg-[#F2DDD9] hover:text-[#8B3C2A] transition-colors shadow-[8px_8px_0_#8B3C2A] active:translate-y-2 active:translate-x-2 active:shadow-none"
        >
          GET DIRECTIONS
        </a>
      </section>

      {/* Closing */}
      <section className="py-32 px-8 text-center bg-[#8B3C2A] text-[#F2DDD9]">
        <h2 className="text-5xl font-black uppercase leading-none mb-8">
          CAN&apos;T WAIT
          <br />
          TO SEE
          <br />
          YOU THERE
        </h2>
        <div className="w-24 h-2 bg-[#F2DDD9] mx-auto mb-8" />
        <p className="font-bold uppercase tracking-widest text-xl mb-16">DANI & SARA</p>
        <p className="font-black text-xs uppercase tracking-widest border-t-4 border-[#F2DDD9] pt-8">
          POWERED BY ZOEJETON
        </p>
      </section>
    </InvitationShell>
  );
}
