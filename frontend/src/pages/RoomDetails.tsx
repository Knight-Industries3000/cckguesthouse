import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

interface Room {
  id: string;
  roomName: string;
  description: string;
  pricePerNight: number;
  featuredImage: string;
  amenities: string | string[];
}

const RoomDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [room, setRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5000/api/rooms/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setRoom(data.data);
        }
      })
      .catch((err) => console.error('Failed to fetch room:', err))
      .finally(() => setLoading(false));
  }, [id]);

  const parseAmenities = (amenities: string | string[] | undefined) => {
    if (!amenities) return [];
    if (Array.isArray(amenities)) return amenities;
    try {
      return JSON.parse(amenities);
    } catch {
      return [];
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center font-display-lg text-primary text-xl">Loading suite details...</div>;
  }

  if (!room) {
    return <div className="min-h-screen flex items-center justify-center font-display-lg text-primary text-xl">Suite not found.</div>;
  }

  return (
    <div className="bg-background text-on-surface font-body-md overflow-x-hidden">

{/* TopAppBar */}
<nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-container-max rounded-xl border border-white/20 bg-white/70 backdrop-blur-xl dark:bg-black/70 flex justify-between items-center px-6 py-4 z-50 shadow-[0_8px_32px_0_rgba(27,28,28,0.05)]">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary cursor-pointer" data-icon="menu">menu</span>
<span className="font-display-lg text-headline-md tracking-tight text-primary dark:text-primary-fixed-dim">CCK Overnight Stay</span>
</div>
<div className="hidden md:flex gap-8">
<a className="text-on-surface-variant font-body-md hover:bg-surface-container-highest/50 transition-all duration-300 px-3 py-1 rounded-lg" href="#">The Guesthouse</a>
<a className="text-primary font-semibold border-b-2 border-secondary px-3 py-1" href="#">Suites</a>
<a className="text-on-surface-variant font-body-md hover:bg-surface-container-highest/50 transition-all duration-300 px-3 py-1 rounded-lg" href="#">Amenities</a>
</div>
<button className="bg-primary text-on-primary px-6 py-2 rounded-full font-label-md active:scale-95 transition-transform">Book Now</button>
</nav>
<main className="pt-32 pb-section-gap">
{/* Breadcrumbs & Gallery Section */}
<div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
<div className="flex items-center gap-2 mb-8 text-on-surface-variant group cursor-pointer">
<span className="material-symbols-outlined text-sm" data-icon="arrow_back">arrow_back</span>
<span className="font-label-md uppercase tracking-wider">Available Rooms</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-12 gap-gutter h-[400px] md:h-[600px] rounded-2xl overflow-hidden shadow-lg mb-12">
<div className="md:col-span-8 h-full relative group">
<img alt={room.roomName} className="w-full h-full object-cover" src={room.featuredImage || "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200"}/>
<div className="absolute bottom-6 left-6 glass-panel px-4 py-2 rounded-lg text-primary font-label-md">Main Bedroom</div>
</div>
<div className="hidden md:grid md:col-span-4 grid-rows-2 gap-gutter h-full">
<div className="relative overflow-hidden">
<img alt="Luxury Bathroom" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800"/>
</div>
<div className="relative overflow-hidden">
<img alt="Lounge Area" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800"/>
<div className="absolute inset-0 bg-black/20 flex items-center justify-center cursor-pointer hover:bg-black/40 transition-colors">
<span className="text-white font-label-md text-lg">+12 Photos</span>
</div>
</div>
</div>
</div>
{/* Title & Description */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
<div className="lg:col-span-8">
<h1 className="font-display-lg text-display-lg mb-4 text-primary">{room.roomName}</h1>
<div className="flex items-center gap-4 mb-8">
<div className="flex items-center text-secondary">
<span className="material-symbols-outlined" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" data-icon="star_half" style={{ fontVariationSettings: "'FILL' 1" }}>star_half</span>
</div>
<span className="text-on-surface-variant font-label-md">(4.8 / 124 reviews)</span>
</div>
<p className="font-body-lg text-on-surface-variant leading-relaxed mb-12 whitespace-pre-wrap">
    {room.description}
</p>
<h3 className="font-headline-sm text-primary mb-6">Suite Amenities</h3>
<div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4 mb-12">
{parseAmenities(room.amenities).map((amenity: string, idx: number) => (
  <div key={idx} className="flex items-center gap-3">
    <span className="material-symbols-outlined text-outline">check_circle</span>
    <span className="font-body-md">{amenity}</span>
  </div>
))}
</div>
{/* Interactive Calendar Mockup */}
<h3 className="font-headline-sm text-primary mb-6">Availability</h3>
<div className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/30 mb-12">
<div className="flex justify-between items-center mb-6">
<h4 className="font-label-md text-lg text-primary">October 2024</h4>
<div className="flex gap-4">
<span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors" data-icon="chevron_left">chevron_left</span>
<span className="material-symbols-outlined cursor-pointer hover:text-primary transition-colors" data-icon="chevron_right">chevron_right</span>
</div>
</div>
<div className="grid grid-cols-7 text-center gap-1">
{/* Weekdays */}
<div className="text-on-surface-variant font-caption py-2">MON</div>
<div className="text-on-surface-variant font-caption py-2">TUE</div>
<div className="text-on-surface-variant font-caption py-2">WED</div>
<div className="text-on-surface-variant font-caption py-2">THU</div>
<div className="text-on-surface-variant font-caption py-2">FRI</div>
<div className="text-on-surface-variant font-caption py-2">SAT</div>
<div className="text-on-surface-variant font-caption py-2">SUN</div>
{/* Days (Sample Set) */}
<div className="py-4 font-body-md text-outline-variant">28</div>
<div className="py-4 font-body-md text-outline-variant">29</div>
<div className="py-4 font-body-md text-outline-variant">30</div>
<div className="py-4 font-body-md hover:bg-primary-fixed cursor-pointer transition-colors rounded-lg">1</div>
<div className="py-4 font-body-md hover:bg-primary-fixed cursor-pointer transition-colors rounded-lg">2</div>
<div className="py-4 font-body-md hover:bg-primary-fixed cursor-pointer transition-colors rounded-lg">3</div>
<div className="py-4 font-body-md hover:bg-primary-fixed cursor-pointer transition-colors rounded-lg">4</div>
<div className="py-4 font-body-md bg-secondary text-on-secondary rounded-lg">5</div>
<div className="py-4 font-body-md bg-secondary/20 rounded-lg">6</div>
<div className="py-4 font-body-md bg-secondary/20 rounded-lg">7</div>
<div className="py-4 font-body-md bg-secondary text-on-secondary rounded-lg">8</div>
<div className="py-4 font-body-md hover:bg-primary-fixed cursor-pointer transition-colors rounded-lg">9</div>
<div className="py-4 font-body-md hover:bg-primary-fixed cursor-pointer transition-colors rounded-lg">10</div>
<div className="py-4 font-body-md hover:bg-primary-fixed cursor-pointer transition-colors rounded-lg">11</div>
</div>
</div>
{/* Reviews */}
<h3 className="font-headline-sm text-primary mb-8">Guest Impressions</h3>
<div className="space-y-8">
<div className="border-b border-outline-variant pb-8">
<div className="flex justify-between items-start mb-4">
<div>
<p className="font-body-md font-bold">Helena Vogel</p>
<p className="font-caption text-on-surface-variant">Stayed in Sept 2024</p>
</div>
<div className="flex text-secondary text-sm">
<span className="material-symbols-outlined" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
</div>
</div>
<p className="font-body-md italic text-on-surface-variant">"A true masterclass in quiet luxury. The artisanal furniture felt incredibly personal, and the breakfast was the highlight of our stay. We will be returning."</p>
</div>
<div className="border-b border-outline-variant pb-8">
<div className="flex justify-between items-start mb-4">
<div>
<p className="font-body-md font-bold">Julian Cross</p>
<p className="font-caption text-on-surface-variant">Stayed in August 2024</p>
</div>
<div className="flex text-secondary text-sm">
<span className="material-symbols-outlined" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" data-icon="star" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
<span className="material-symbols-outlined" data-icon="star" style="font-variation-settings: 'FILL' 0;">star</span>
</div>
</div>
<p className="font-body-md italic text-on-surface-variant">"Incredible attention to detail. The space felt more like a private residence than a hotel suite. Perfectly located for a quiet getaway."</p>
</div>
</div>
</div>
{/* Sidebar Content (Visible on Desktop) */}
<div className="hidden lg:block lg:col-span-4">
<div className="sticky top-32 glass-panel p-8 rounded-2xl border border-outline-variant custom-shadow">
<div className="flex justify-between items-end mb-8">
<div>
<span className="font-display-lg text-primary">NAD {room.pricePerNight}</span>
<span className="text-on-surface-variant font-label-md">/ night</span>
</div>
<span className="text-secondary font-label-md">Reserved 3 times today</span>
</div>
<div className="space-y-4 mb-8">
<div className="grid grid-cols-2 gap-4">
<div className="bg-surface-container-low p-4 rounded-xl">
<label className="font-caption uppercase text-on-surface-variant mb-1 block">Check-in</label>
<p className="font-body-md font-semibold">Select Date</p>
</div>
<div className="bg-surface-container-low p-4 rounded-xl">
<label className="font-caption uppercase text-on-surface-variant mb-1 block">Check-out</label>
<p className="font-body-md font-semibold">Select Date</p>
</div>
</div>
<div className="bg-surface-container-low p-4 rounded-xl">
<label className="font-caption uppercase text-on-surface-variant mb-1 block">Guests</label>
<p className="font-body-md font-semibold">2 Adults</p>
</div>
</div>
<Link to={`/book/${room.id}`} className="w-full bg-primary text-on-primary py-4 rounded-xl font-label-md text-lg active:scale-[0.98] transition-all hover:bg-primary-container mb-4 block text-center">Reserve Room</Link>
<p className="text-center text-caption text-on-surface-variant">You won't be charged yet</p>
</div>
</div>
</div>
</div>
{/* Related Content */}
<section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-section-gap">
<h3 className="font-headline-md text-primary mb-12">Similar Sanctuaries</h3>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
{/* Room Card 1 */}
<div className="group cursor-pointer">
<div className="aspect-[4/3] rounded-2xl overflow-hidden mb-4 relative">
<img alt="Deluxe Room" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="A refined deluxe room in a luxury boutique hotel, featuring soft grey and warm beige tones. The room is filled with natural light, highlighting a large plush bed with artisanal throw pillows. A small writing desk made of dark walnut sits near a window draped in sheer linen curtains. The mood is sophisticated, airy, and inviting, captured with an elegant editorial photographic style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAa1FVa7PAirxgtkql4klQicmdeunmovjxbgPK4KJATyCDyIZTfciqad4FiWSOoXu8eDBBLwykOXJw2W_nrUbcUHe1WX_Y0wIc5q_8Nu1hMfakoxt_WAIyCmw1Qx83obSnPWQ7h2l1ffn4xEAolmXcvZ7e_4__GKnvDMnGM3_f6GemOY3CnYRjwclWF4RCyZiSlPjY4si1h-ghTGveQxKN9zfWj3uvIlLlSN_4iGloHTujLq6P2GnR8nsMidVMz5mojVPQXDT9yhggn"/>
<div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full font-label-md text-secondary">Soft Gold Selection</div>
</div>
<h4 className="font-headline-sm text-primary group-hover:text-secondary transition-colors">Deluxe Room</h4>
<p className="text-on-surface-variant mb-2">Refined comfort with garden views</p>
<p className="font-label-md text-primary">NAD 320 / night</p>
</div>
{/* Room Card 2 */}
<div className="group cursor-pointer">
<div className="aspect-[4/3] rounded-2xl overflow-hidden mb-4 relative">
<img alt="Family Suite" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="A spacious and elegant family suite designed with a warm, modern aesthetic. The layout includes two separate sleeping areas partitioned by glass and timber screens. The furniture is robust yet artisanal, crafted from light-colored hardwoods. The color palette revolves around earthy browns, creams, and muted terracotta. The lighting is bright and cheerful, suggesting a welcoming space for families." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqfg3FtY0cge65JzD7v_btxKhQscvajh-FkFjX_Vk0TZzYRUkcSKUN5EBs7ggtzJwoOb-c37nd9dEaa5pspfn7yMGtBtfsZvaFU10cAHq5v6LcSYqznAD9ALw6mZRllXmODTxaslPNVR5NwfTNr4GWvVM6cj8sIYgogagkjf6w1i3h7YLD9KLKBqQoNVCRDmubPm7sNdMY8UI4R8w855LWiNpvQusSpbbTAg_GO_53Ybnv7SZhOP4Vitvhi_iubxNQ37jryY8zLf0H"/>
</div>
<h4 className="font-headline-sm text-primary group-hover:text-secondary transition-colors">Family Suite</h4>
<p className="text-on-surface-variant mb-2">Expansive space for connection</p>
<p className="font-label-md text-primary">NAD 580 / night</p>
</div>
{/* Room Card 3 (Hidden on mobile) */}
<div className="hidden lg:block group cursor-pointer">
<div className="aspect-[4/3] rounded-2xl overflow-hidden mb-4 relative">
<img alt="Penthouse" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="A breathtaking penthouse suite featuring a panoramic city view through sweeping curved glass walls. The interior is a masterpiece of minimalism, with a focus on high-end sculptural furniture and a neutral tonal palette. Soft amber accent lighting creates a warm glow as dusk settles over the city outside. The visual atmosphere is one of exclusive, elevated luxury and modern sophistication." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCW69y-WyQIqKOR0Hglm1xzTII94ADk7qVLLAzTcFI1Vams3PwFvQGQHAGqeiVZTk2BRBz__CW5rbL9j_QFAZ6wG3O4tzjPh3QVxIkb84mgMClUT_60-xeo_ZLO18op5TvcOWSkuyJSX3P0t0h5EI5pArPzqFxLYtPBBFbLxSWOUQ03DOtFmPVkZVqasIV5c2QhqwvwtafwcW-wLtT_yJUMr6rfia6tUGeLin7Jt9jRmcF--oPivt1CTbJCljEP-HCZxqzbvBMbBkZH"/>
</div>
<h4 className="font-headline-sm text-primary group-hover:text-secondary transition-colors">The Penthouse</h4>
<p className="text-on-surface-variant mb-2">Elevated living with panoramic views</p>
<p className="font-label-md text-primary">NAD 950 / night</p>
</div>
</div>
</section>
</main>
{/* Mobile Sticky Booking Panel */}
<div className="lg:hidden fixed bottom-0 left-0 right-0 glass-panel border-t border-outline-variant p-4 z-40">
<div className="flex justify-between items-center max-w-container-max mx-auto">
<div>
<p className="font-display-lg text-primary text-2xl">NAD {room.pricePerNight} <span className="text-caption font-normal">/ night</span></p>
<p className="text-caption text-secondary font-semibold">Select Dates</p>
</div>
<Link to={`/book/${room.id}`} className="bg-primary text-on-primary px-8 py-3 rounded-xl font-label-md active:scale-95 transition-transform block text-center">Reserve</Link>
</div>
</div>
{/* Footer */}
<footer className="w-full rounded-t-xl mt-section-gap bg-surface-container-low dark:bg-inverse-surface border-t border-outline-variant flex flex-col md:flex-row justify-between items-center px-margin-mobile md:px-margin-desktop py-12 gap-8">
<div className="flex flex-col items-center md:items-start gap-4">
<span className="font-display-lg text-headline-sm text-primary dark:text-primary-fixed-dim">CCK Overnight Stay</span>
<p className="font-body-md text-on-surface-variant dark:text-surface-variant max-w-xs text-center md:text-left">
                Experience the art of slow living in our curated boutique sanctuary.
            </p>
</div>
<div className="flex flex-wrap justify-center gap-8">
<a className="text-on-surface-variant dark:text-surface-variant hover:text-secondary transition-colors font-body-md" href="#">The Guesthouse</a>
<a className="text-on-surface-variant dark:text-surface-variant hover:text-secondary transition-colors font-body-md" href="#">Suites</a>
<a className="text-on-surface-variant dark:text-surface-variant hover:text-secondary transition-colors font-body-md" href="#">Amenities</a>
<a className="text-on-surface-variant dark:text-surface-variant hover:text-secondary transition-colors font-body-md" href="#">Contact Us</a>
</div>
<div className="flex flex-col items-center md:items-end gap-2">
<p className="font-body-md text-on-surface-variant dark:text-surface-variant">© 2024 CCK Overnight Stay. All rights reserved.</p>
<div className="flex gap-4">
<span className="material-symbols-outlined text-outline cursor-pointer hover:text-primary transition-colors" data-icon="facebook">social_leaderboard</span>
<span className="material-symbols-outlined text-outline cursor-pointer hover:text-primary transition-colors" data-icon="instagram">camera</span>
</div>
</div>
</footer>

    </div>
  );
};

export default RoomDetails;
