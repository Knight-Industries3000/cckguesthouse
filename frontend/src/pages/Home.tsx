import React, { useState, useEffect } from 'react';

interface Room {
  id: string;
  roomName: string;
  description: string;
  pricePerNight: number;
  featuredImage: string;
  amenities: string | string[];
}

const Home = () => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/rooms')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setRooms(data.data || []);
        }
      })
      .catch((err) => console.error('Failed to fetch rooms:', err))
      .finally(() => setLoading(false));
  }, []);

  const parseAmenities = (amenities: string | string[]) => {
    if (Array.isArray(amenities)) return amenities;
    try {
      return JSON.parse(amenities);
    } catch {
      return [];
    }
  };

  return (
    <div className="bg-background text-on-surface font-body-md overflow-x-hidden">

{/* TopAppBar */}
<header className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-container-max rounded-full glass-panel luxury-shadow border border-white/20 flex justify-between items-center px-8 py-4 z-50 transition-all hover:bg-white/80">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary">menu</span>
<h1 className="font-display-lg text-headline-md tracking-tight text-primary">CCK Overnight Stay</h1>
</div>
<nav className="hidden md:flex gap-8 items-center">
<a className="text-primary font-semibold border-b-2 border-secondary font-body-md" href="#">Home</a>
<a className="text-on-surface-variant font-body-md hover:text-secondary transition-all" href="#">The Guesthouse</a>
<a className="text-on-surface-variant font-body-md hover:text-secondary transition-all" href="#">Suites</a>
<a className="text-on-surface-variant font-body-md hover:text-secondary transition-all" href="#">Amenities</a>
</nav>
<button className="bg-primary text-on-primary px-6 py-2 rounded-full font-label-md hover:bg-primary-container transition-all active:scale-95">Book Now</button>
</header>
{/* Hero Section */}
<section className="relative h-screen w-full flex items-center justify-center pt-20">
<div className="absolute inset-0 z-0">
<img className="w-full h-full object-cover" data-alt="A grand luxury boutique guesthouse exterior captured at dusk with warm amber light spilling from large windows. The building features elegant classical architecture with modern minimalist touches, surrounded by manicured gardens and tall cypress trees under a soft purple twilight sky. The lighting is high-end and cinematic, emphasizing a warm sophistication and welcoming atmosphere with a premium, curated feel." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvnzVbxu3ApFMo2Scb6z7J9hXloQw3h6MPUEgDvgQKeHOUJhuWK8siZ9HsZ1lfBx7t1sBcuZYySlwK9PegqsE7UT8uh6MWR99VKRtt3pg5eA_Ja1UBjd5oz1mEbtzv3uo6d4IDO9u2GN_RC9UHFa_oK2B6RhN07EdSkyf4qnC3D5Kvhj7E3M4sZ-OVBRG9N2bVTxUMORXec-vMpguGmvYZxqB7NYfv2PQwnRqa1mASUyg4upRxgt0dllhKQ0_Dv0Ksc4YjKpE658GI"/>
<div className="absolute inset-0 bg-black/30"></div>
</div>
<div className="relative z-10 text-center max-w-3xl px-margin-mobile md:px-margin-desktop">
<div className="glass-panel p-12 rounded-3xl luxury-shadow border border-white/20 backdrop-blur-xl">
<h2 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6">Experience Comfort at CCK Overnight Stay</h2>
<p className="font-body-lg text-on-surface-variant mb-10">Luxury, comfort, and affordable overnight accommodation in the heart of the city's most serene district.</p>
<button className="bg-primary text-on-primary px-10 py-4 rounded-full font-label-md text-lg hover:shadow-lg transition-all active:scale-95">Book a Room</button>
</div>
</div>
{/* Booking Bar Overlay */}
<div className="absolute bottom-0 translate-y-1/2 left-1/2 -translate-x-1/2 w-full max-w-container-max px-margin-mobile md:px-margin-desktop z-20">
<div className="glass-panel p-8 rounded-3xl luxury-shadow border border-white/20 backdrop-blur-xl flex flex-col md:flex-row gap-4 items-end">
<div className="w-full flex-1">
<label className="block font-label-md text-primary mb-2">Check-in</label>
<input className="w-full bg-surface-container-low border-none rounded-lg focus:ring-1 focus:ring-secondary text-on-surface" type="date"/>
</div>
<div className="w-full flex-1">
<label className="block font-label-md text-primary mb-2">Check-out</label>
<input className="w-full bg-surface-container-low border-none rounded-lg focus:ring-1 focus:ring-secondary text-on-surface" type="date"/>
</div>
<div className="w-full flex-1">
<label className="block font-label-md text-primary mb-2">Guests</label>
<select className="w-full bg-surface-container-low border-none rounded-lg focus:ring-1 focus:ring-secondary text-on-surface">
<option>1 Guest</option>
<option>2 Guests</option>
<option>3 Guests</option>
<option>4 Guests</option>
</select>
</div>
<div className="w-full flex-1">
<label className="block font-label-md text-primary mb-2">Room Type</label>
<select className="w-full bg-surface-container-low border-none rounded-lg focus:ring-1 focus:ring-secondary text-on-surface">
<option>Suite</option>
<option>Standard</option>
<option>Executive</option>
</select>
</div>
<button className="w-full md:w-auto bg-secondary text-on-secondary px-8 py-3 rounded-lg font-label-md hover:bg-secondary-container hover:text-on-secondary-container transition-all">Search</button>
</div>
</div>
</section>
{/* About Section */}
<section className="mt-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto flex flex-col md:flex-row items-center gap-16">
<div className="w-full md:w-1/2">
<span className="text-secondary font-label-md uppercase tracking-widest mb-4 block">Refined Living</span>
<h2 className="font-display-lg text-headline-md md:text-display-lg text-primary mb-6">Your Sanctuary in the City</h2>
<p className="font-body-lg text-on-surface-variant leading-relaxed mb-8">
                CCK Overnight Stay is more than just a guesthouse; it’s a meticulously curated escape designed for the modern traveler. We bridge the gap between high-end boutique luxury and the personal warmth of a private residence. Here, every detail from the Egyptian cotton linens to the artisanal morning breakfast is chosen to provide a sense of calm, disciplined excellence.
            </p>
<div className="flex gap-8">
<div className="text-center">
<div className="text-primary font-display-lg text-headline-md">15</div>
<div className="font-label-md text-on-surface-variant">Luxury Suites</div>
</div>
<div className="text-center">
<div className="text-primary font-display-lg text-headline-md">4.9</div>
<div className="font-label-md text-on-surface-variant">Guest Rating</div>
</div>
<div className="text-center">
<div className="text-primary font-display-lg text-headline-md">24/7</div>
<div className="font-label-md text-on-surface-variant">Concierge</div>
</div>
</div>
</div>
<div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
<img className="w-full h-80 object-cover rounded-2xl luxury-shadow" data-alt="An interior view of a luxury guesthouse lobby featuring soft beige walls, minimalist mid-century modern furniture, and a large arched window overlooking a lush green courtyard. The lighting is soft and natural, emphasizing a clean, airy, and sophisticated aesthetic consistent with a high-end boutique hotel. Warm clay brown accents are visible in the upholstery." src="https://lh3.googleusercontent.com/aida-public/AB6AXuChkE6zpB0Bo9_Z6HYJG_adKeavK9TecPgNlQMVnnMNT2TE0EhDFmC3B_02m7WtQJdnIi47EFUS2dEjQVDqDwgWNKTRGMKMb8VF0gpNiaQPVYuFzi0MAF2k3vc9AMNOT1iaurC5L1228LiNLX-S4sMZF2txZEyfWqFMTZO6BV3m0vlgG2q4jwCIRA2lNlumi_4x09ZsD9OdD7NMtZt7-aa_-odphC5fO18F8bI76VvwXXsXSBIeigER7sHxQ_Zea6oR7WUUAQSTUAwd"/>
<img className="w-full h-80 object-cover rounded-2xl luxury-shadow mt-12" data-alt="A close-up shot of a beautifully prepared breakfast tray on a crisp white linen bed. The tray holds fresh croissants, artisanal coffee in a ceramic mug, and a small vase with a single gold-colored flower. The morning sunlight streams through sheer curtains, creating a serene and indulgent mood that evokes luxury and comfort in a boutique guesthouse setting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3-GuEoyhPBvCP--Ebmg8H3mw-RtgABjQgIicnVS_OROZUQ7g7t47KjbmNmd_9VmRarlXvfh8DQM2A26DRljn0kMeqvBYxIL83onVR2kFzsmjfjVdZNkydqoRVE5GXCgphgSeFpk2hNbq_nSrA_tb0GrGchjXQXmZUzHsTVTU2NAWSOiYYbL25LHVvwg2hArxhZa8mia9TH92179jQFj0xr9isaFlesqp3L3kD4CQG_g3BOGyr3cvegCleZmFWo-r0giWTIqQ0aUTG"/>
</div>
</section>
{/* Featured Rooms */}
<section className="mt-section-gap bg-surface-container-low py-section-gap">
<div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
<div className="flex justify-between items-end mb-12">
<div>
<span className="text-secondary font-label-md uppercase tracking-widest mb-2 block">Accommodations</span>
<h2 className="font-display-lg text-headline-md md:text-headline-md text-primary">Featured Suites</h2>
</div>
<button className="text-primary border-b border-primary pb-1 font-label-md hover:text-secondary hover:border-secondary transition-all">View All Rooms</button>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
  {loading ? (
    <div className="col-span-3 text-center py-12 text-on-surface-variant font-label-md">Loading luxury suites...</div>
  ) : (
    rooms.slice(0, 3).map((room) => (
      <div key={room.id} className="bg-white rounded-2xl overflow-hidden luxury-shadow group flex flex-col">
        <div className="h-64 overflow-hidden relative shrink-0">
          <img 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
            alt={room.roomName} 
            src={room.featuredImage || 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800'} 
          />
        </div>
        <div className="p-6 flex flex-col flex-1">
          <div className="flex justify-between items-start mb-4">
            <h3 className="font-headline-sm text-primary">{room.roomName}</h3>
            <div className="text-right shrink-0 ml-4">
              <span className="font-display-lg text-headline-sm text-primary">NAD {room.pricePerNight}</span>
              <span className="text-on-surface-variant font-caption block">/night</span>
            </div>
          </div>
          <div className="flex gap-4 mb-6">
            <div className="flex items-center gap-1 text-on-surface-variant">
              <span className="material-symbols-outlined text-[20px]">group</span>
              <span className="text-caption">2 Guests</span>
            </div>
            <div className="flex items-center gap-1 text-on-surface-variant">
              <span className="material-symbols-outlined text-[20px]">king_bed</span>
              <span className="text-caption">King Bed</span>
            </div>
          </div>
          <div className="flex gap-2 mb-8 flex-wrap flex-1 content-start">
            {parseAmenities(room.amenities).slice(0, 3).map((amenity: string, idx: number) => (
               <span key={idx} className="bg-surface-container px-3 py-1 rounded-full text-caption text-on-surface-variant border border-outline-variant">{amenity}</span>
            ))}
          </div>
          <button className="w-full border border-secondary text-secondary py-3 rounded-lg font-label-md hover:bg-secondary hover:text-on-secondary transition-all mt-auto">View Room</button>
        </div>
      </div>
    ))
  )}
</div>
</div>
</section>
{/* Amenities Grid */}
<section className="mt-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center">
<span className="text-secondary font-label-md uppercase tracking-widest mb-4 block">Our Amenities</span>
<h2 className="font-display-lg text-headline-md md:text-headline-md text-primary mb-16">Designed for Your Comfort</h2>
<div className="grid grid-cols-2 md:grid-cols-5 gap-12">
<div className="flex flex-col items-center gap-4">
<div className="w-20 h-20 rounded-full bg-tertiary-fixed flex items-center justify-center">
<span className="material-symbols-outlined text-primary text-3xl">wifi</span>
</div>
<span className="font-label-md text-on-surface">High-Speed WiFi</span>
</div>
<div className="flex flex-col items-center gap-4">
<div className="w-20 h-20 rounded-full bg-tertiary-fixed flex items-center justify-center">
<span className="material-symbols-outlined text-primary text-3xl">ac_unit</span>
</div>
<span className="font-label-md text-on-surface">Air Conditioning</span>
</div>
<div className="flex flex-col items-center gap-4">
<div className="w-20 h-20 rounded-full bg-tertiary-fixed flex items-center justify-center">
<span className="material-symbols-outlined text-primary text-3xl">restaurant</span>
</div>
<span className="font-label-md text-on-surface">Artisanal Breakfast</span>
</div>
<div className="flex flex-col items-center gap-4">
<div className="w-20 h-20 rounded-full bg-tertiary-fixed flex items-center justify-center">
<span className="material-symbols-outlined text-primary text-3xl">local_parking</span>
</div>
<span className="font-label-md text-on-surface">Secure Parking</span>
</div>
<div className="flex flex-col items-center gap-4">
<div className="w-20 h-20 rounded-full bg-tertiary-fixed flex items-center justify-center">
<span className="material-symbols-outlined text-primary text-3xl">pool</span>
</div>
<span className="font-label-md text-on-surface">Swimming Pool</span>
</div>
</div>
</section>
{/* Testimonials */}
<section className="mt-section-gap px-margin-mobile md:px-margin-desktop bg-primary py-section-gap">
<div className="max-w-container-max mx-auto">
<div className="text-center mb-16">
<h2 className="font-display-lg text-headline-md text-on-primary">Guest Reflections</h2>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-12">
<div className="bg-white/10 backdrop-blur-md p-10 rounded-2xl border border-white/10">
<div className="flex gap-1 text-secondary-fixed mb-6">
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
</div>
<p className="font-body-lg text-on-primary italic mb-8 leading-relaxed">
                        "The perfect blend of modern convenience and classic hospitality. The staff at CCK treat you like royalty from the moment you step through the door. It's my go-to whenever I'm in the city for work or leisure."
                    </p>
<div className="flex items-center gap-4">
<div className="w-12 h-12 bg-primary-fixed-dim rounded-full"></div>
<div>
<span className="block font-label-md text-on-primary">Eleanor Sterling</span>
<span className="block text-caption text-primary-fixed">Executive Director</span>
</div>
</div>
</div>
<div className="bg-white/10 backdrop-blur-md p-10 rounded-2xl border border-white/10">
<div className="flex gap-1 text-secondary-fixed mb-6">
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
</div>
<p className="font-body-lg text-on-primary italic mb-8 leading-relaxed">
                        "I was blown away by the Heritage Suite. The attention to detail in the interior design is incredible. Quiet, peaceful, and the breakfast was simply divine. Best value for money luxury stay I've experienced."
                    </p>
<div className="flex items-center gap-4">
<div className="w-12 h-12 bg-primary-fixed-dim rounded-full"></div>
<div>
<span className="block font-label-md text-on-primary">Marcus Thorne</span>
<span className="block text-caption text-primary-fixed">Travel Writer</span>
</div>
</div>
</div>
</div>
</div>
</section>
{/* Gallery */}
<section className="mt-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
<div className="text-center mb-12">
<span className="text-secondary font-label-md uppercase tracking-widest mb-2 block">Visual Journey</span>
<h2 className="font-display-lg text-headline-md text-primary">Glimpse into Excellence</h2>
</div>
<div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
<div className="col-span-2 row-span-2 relative overflow-hidden rounded-2xl">
<img className="w-full h-full object-cover" data-alt="A wide architectural shot of a minimalist swimming pool area at a boutique guesthouse. The pool is surrounded by white limestone tiles and elegant charcoal-gray lounge chairs. The water is a pristine turquoise, reflecting the soft gold of the late afternoon sun. The scene is quiet, high-end, and perfectly aligned with a luxury guesthouse brand identity." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcGhfZinm47Aj9OtWcG4DyNwEsxziwwVlQpXFDro6SqX7g_Zw0kW8GjjmRdSqED2W9Xpg73kKQBsQMmgEsFqeDQkmD_qHVV8id22RRk6rhOP2pGY6F6mDTjzBx1FL7J-HUJyPScWSIzQHd5_SLj10fbPsEoM914dftWPkkZZzX-_eSs2FuxKWnEKKAvn_CIT72PMyIWrAO1Eup_Q1nQC4iJ87fHLA-XmgYLoQ3ecjyq0tDrjXlyY5GYwNpqS-l66-L0sXv8YV16hvo"/>
</div>
<div className="relative overflow-hidden rounded-2xl">
<img className="w-full h-full object-cover" data-alt="A cozy, elegantly lit bathroom featuring a deep soaking tub and gold fixtures. Soft candlelight and premium white towels create a spa-like atmosphere. The tiles are a sophisticated soft beige, contributing to the warm sophistication of the brand's visual identity." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3PmWNkNN3u0NE32JczqaSZfhvMQ1CUV_nwvs5CFpH5PN1qHW26G5oukKmwlXcKPG3MZfMiged8RgGgTPwAtCDrnJpdu3jhnYZyMSsbJCxSX7GiZajQPcWMCe9nVfc0IMOmjiIB-rnWGGeb8-0BYvHxB8MaQEiVdM2fF9PG2w-Yan2lqGrIaOXvI__NWfBpStbT_brGQ3dONxouWEZFC95WrIxoaiRBk5jnsJYgxlknUIsc4na50WVHb4gxewo49rfysTMMaYtxsHH"/>
</div>
<div className="row-span-2 relative overflow-hidden rounded-2xl">
<img className="w-full h-full object-cover" data-alt="A meticulously curated garden terrace with gravel paths, manicured hedges, and comfortable outdoor seating. Potted plants and subtle outdoor lighting create an inviting space for evening relaxation. The setting is a private sanctuary, emphasizing peace and luxury in a city environment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdGPV2UOuIigr8afrChek9fpsmJwMAtcgwrCHKoOSFofRdSw3VH776qcj9nJhHo_VxAAHEPhpC1NXo8w3ta2zQoElpV2ZU9T1JgaOYovL2O99PmcTY2Eyaggdg2EjrW34SAxtbplrHld3KweOTUlF_so-PGT9g5HUfxtMsfXrutkK0tF_olC_2hkdfynn3dCWEUs1Mg3kuKEsrve05mwAzJDtJP2n2rx2k2j9u10FmXXotyN_ltGBuZp4QrBIQHt7P781d8AXSvkPW"/>
</div>
<div className="relative overflow-hidden rounded-2xl">
<img className="w-full h-full object-cover" data-alt="A high-end dining area with artisanal wooden tables and plush beige chairs. A large window provides a view of a peaceful courtyard. The lighting is warm and welcoming, perfectly showcasing the boutique guesthouse's commitment to sophisticated, comfortable social spaces." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzOeGe4RDiUmZKvXi2-kpWhP_sRZ6V-poPyfX64lgGZdylIP063CK5Oj9JSFmcHUoT3S506tK7_bUWX3igtJinuut7aiYkSCeDoCLSX_Aq0ctBjhq7CbsMH0qyTickU67fbkz5b8EILVmmF50ptVIFHytIR6CDBiUxrVlzOqNPCb3N8fuygIVnP2Y4vELUd3M1xOFnQBEB-Ype0lyyvmuvtDrw2ZiNFvzIB0rZvMj0PzNHdmQ8VeuRVGb7Iy6cCAvcuoBm9gRlTvXT"/>
</div>
</div>
</section>
{/* Contact & Map */}
<section className="mt-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto flex flex-col md:flex-row gap-12 mb-20">
<div className="w-full md:w-1/2">
<h2 className="font-display-lg text-headline-md text-primary mb-8">Reach Out</h2>
<div className="space-y-6">
<div className="flex items-start gap-4">
<span className="material-symbols-outlined text-secondary">location_on</span>
<div>
<span className="block font-label-md text-on-surface">Address</span>
<p className="text-on-surface-variant">12 Heritage Lane, Sandton, Johannesburg, South Africa</p>
</div>
</div>
<div className="flex items-start gap-4">
<span className="material-symbols-outlined text-secondary">phone</span>
<div>
<span className="block font-label-md text-on-surface">Phone</span>
<p className="text-on-surface-variant">+27 11 456 7890</p>
</div>
</div>
<div className="flex items-start gap-4">
<span className="material-symbols-outlined text-secondary">mail</span>
<div>
<span className="block font-label-md text-on-surface">Email</span>
<p className="text-on-surface-variant">reservations@cckovernight.com</p>
</div>
</div>
</div>
<form className="mt-12 space-y-4">
<input className="w-full bg-surface-container border-none rounded-lg p-4 focus:ring-1 focus:ring-secondary" placeholder="Your Name" type="text"/>
<input className="w-full bg-surface-container border-none rounded-lg p-4 focus:ring-1 focus:ring-secondary" placeholder="Your Email" type="email"/>
<textarea className="w-full bg-surface-container border-none rounded-lg p-4 focus:ring-1 focus:ring-secondary" placeholder="Your Message" rows="4"></textarea>
<button className="bg-primary text-on-primary px-10 py-4 rounded-full font-label-md w-full md:w-auto hover:bg-primary-container transition-all">Send Message</button>
</form>
</div>
<div className="w-full md:w-1/2 h-[500px] rounded-2xl overflow-hidden luxury-shadow">
<div className="w-full h-full bg-surface-container-high flex items-center justify-center relative">
<img className="w-full h-full object-cover grayscale opacity-50" data-alt="A stylized aerial map view of an upscale neighborhood with clean grid layouts and lush green spaces. The map aesthetic is minimal, using shades of gray and soft gold to highlight key landmarks, perfectly fitting the sophisticated brand identity of CCK Overnight Stay." data-location="Johannesburg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8apc8wzZA0aOqZummz6xvIWYPJAJwLgr9b4RQNeidR4CB6xHH7FaDeeDP2FghGqWZ8TBoPAUpYr5LVRLsWmkWOk7eNbjg6Ui20eRnxUKjW1KnXYBdt4d2DbXvGcINAy0ZlCWmchwpfhi11kFj2iVuQZSkJQ4LwTVQ43YM5MnldURynAr0BZK5eOdLo0bX_Y9ghPD1zh9QJxNMg2ekHHq0LFDv5d2fgWoN5DdqjugmEh_vPcK-0UWASdbbSN7MsdJ4saZle_t6BAo1"/>
<div className="absolute inset-0 flex items-center justify-center">
<div className="bg-primary text-on-primary p-4 rounded-full luxury-shadow border-4 border-white animate-bounce">
<span className="material-symbols-outlined">location_on</span>
</div>
</div>
</div>
</div>
</section>
{/* Footer */}
<footer className="w-full rounded-t-xl mt-section-gap bg-surface-container-low border-t border-outline-variant flex flex-col md:flex-row justify-between items-center px-margin-mobile md:px-margin-desktop py-12 gap-8">
<div>
<h2 className="font-display-lg text-headline-sm text-primary mb-2">CCK Overnight Stay</h2>
<p className="text-on-surface-variant font-body-md max-w-xs">Elevated accommodation for the discerning traveler. Professionalism in every detail.</p>
</div>
<div className="flex gap-8">
<a className="text-on-surface-variant font-body-md hover:text-secondary transition-colors" href="#">The Guesthouse</a>
<a className="text-on-surface-variant font-body-md hover:text-secondary transition-colors" href="#">Suites</a>
<a className="text-on-surface-variant font-body-md hover:text-secondary transition-colors" href="#">Amenities</a>
<a className="text-on-surface-variant font-body-md hover:text-secondary transition-colors" href="#">Contact Us</a>
</div>
<div className="text-right">
<div className="flex gap-4 mb-4 justify-center md:justify-end">
<span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer">social_leaderboard</span>
<span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer">photo_camera</span>
<span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer">alternate_email</span>
</div>
<p className="text-on-surface-variant font-body-md">© 2024 CCK Overnight Stay. All rights reserved.</p>
</div>
</footer>

    </div>
  );
};

export default Home;
