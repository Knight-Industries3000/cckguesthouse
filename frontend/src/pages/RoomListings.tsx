import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface Room {
  id: string;
  roomName: string;
  description: string;
  pricePerNight: number;
  featuredImage: string;
  amenities: string | string[];
}

const RoomListings = () => {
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
<header className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-container-max rounded-xl border border-white/20 bg-white/70 backdrop-blur-xl z-50 flex justify-between items-center px-6 py-4 shadow-[0_8px_32px_0_rgba(27,28,28,0.05)]">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary">menu</span>
<span className="font-display-lg text-headline-md tracking-tight text-primary">CCK Overnight Stay</span>
</div>
<nav className="hidden md:flex items-center gap-8">
<a className="text-on-surface-variant font-body-md hover:bg-surface-container-highest/50 transition-all duration-300 px-3 py-1 rounded-lg" href="#">The Guesthouse</a>
<a className="text-primary font-semibold border-b-2 border-secondary font-body-md transition-all duration-300 px-3 py-1" href="#">Suites</a>
<a className="text-on-surface-variant font-body-md hover:bg-surface-container-highest/50 transition-all duration-300 px-3 py-1 rounded-lg" href="#">Amenities</a>
<a className="text-on-surface-variant font-body-md hover:bg-surface-container-highest/50 transition-all duration-300 px-3 py-1 rounded-lg" href="#">Contact Us</a>
</nav>
<button className="bg-primary text-white px-6 py-2 rounded-full font-label-md active:scale-95 transition-transform">Book Now</button>
</header>
<main className="pt-32 pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
{/* Hero Search Section */}
<section className="mb-16">
<div className="mb-12 text-center">
<h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-4">Our Curated Suites</h1>
<p className="text-on-surface-variant font-body-lg max-w-2xl mx-auto">Discover a sanctuary of modern luxury and warm sophistication, tailored for your ultimate comfort.</p>
</div>
{/* Search & Filter Bar */}
<div className="glass-card rounded-2xl p-6 shadow-sm mb-8">
<div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
<div className="flex flex-col gap-2">
<label className="font-label-md text-primary">Check-in</label>
<input className="bg-surface-container-low border-none rounded-lg focus:ring-1 focus:ring-secondary py-3 text-body-md" type="date"/>
</div>
<div className="flex flex-col gap-2">
<label className="font-label-md text-primary">Check-out</label>
<input className="bg-surface-container-low border-none rounded-lg focus:ring-1 focus:ring-secondary py-3 text-body-md" type="date"/>
</div>
<div className="flex flex-col gap-2">
<label className="font-label-md text-primary">Guests</label>
<select className="bg-surface-container-low border-none rounded-lg focus:ring-1 focus:ring-secondary py-3 text-body-md">
<option>1 Guest</option>
<option selected="">2 Guests</option>
<option>3 Guests</option>
<option>4+ Guests</option>
</select>
</div>
<button className="bg-primary text-white w-full py-4 rounded-lg font-label-md hover:shadow-lg transition-all flex items-center justify-center gap-2">
<span className="material-symbols-outlined">search</span>
                        Search Availability
                    </button>
</div>
{/* Advanced Filters (Expandable Concept) */}
<div className="mt-8 pt-8 border-t border-outline-variant grid grid-cols-1 md:grid-cols-3 gap-12">
<div>
<h4 className="font-label-md text-primary mb-4">Price Range (per night)</h4>
<input className="w-full accent-secondary" max="1000" min="100" type="range"/>
<div className="flex justify-between mt-2 font-caption text-on-surface-variant">
<span>NAD 100</span>
<span>NAD 1,000+</span>
</div>
</div>
<div>
<h4 className="font-label-md text-primary mb-4">Room Type</h4>
<div className="flex flex-wrap gap-2">
<button className="px-4 py-1.5 rounded-full border border-secondary bg-secondary/10 text-on-secondary-fixed-variant font-caption">Standard</button>
<button className="px-4 py-1.5 rounded-full border border-outline-variant hover:border-secondary transition-colors font-caption">Deluxe</button>
<button className="px-4 py-1.5 rounded-full border border-outline-variant hover:border-secondary transition-colors font-caption">Executive</button>
<button className="px-4 py-1.5 rounded-full border border-outline-variant hover:border-secondary transition-colors font-caption">Family</button>
</div>
</div>
<div>
<h4 className="font-label-md text-primary mb-4">Amenities</h4>
<div className="grid grid-cols-2 gap-2">
<label className="flex items-center gap-2 font-caption text-on-surface-variant">
<input checked="" className="rounded text-secondary focus:ring-secondary border-outline-variant" type="checkbox"/> WiFi
                            </label>
<label className="flex items-center gap-2 font-caption text-on-surface-variant">
<input className="rounded text-secondary focus:ring-secondary border-outline-variant" type="checkbox"/> AC
                            </label>
<label className="flex items-center gap-2 font-caption text-on-surface-variant">
<input className="rounded text-secondary focus:ring-secondary border-outline-variant" type="checkbox"/> Breakfast
                            </label>
<label className="flex items-center gap-2 font-caption text-on-surface-variant">
<input className="rounded text-secondary focus:ring-secondary border-outline-variant" type="checkbox"/> Pool
                            </label>
</div>
</div>
</div>
</div>
</section>
{/* Room Listings */}
<div className="space-y-gutter">
  {loading ? (
    <div className="text-center py-12 text-on-surface-variant font-label-md">Loading luxury suites...</div>
  ) : rooms.length === 0 ? (
    <div className="text-center py-12 text-on-surface-variant font-label-md">No rooms found.</div>
  ) : (
    rooms.map(room => (
      <div key={room.id} className="flex flex-col md:flex-row bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-outline-variant/30 group">
        <div className="w-full md:w-2/5 h-64 md:h-auto relative overflow-hidden shrink-0">
          <img alt={room.roomName} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={room.featuredImage || "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800"}/>
        </div>
        <div className="w-full md:w-3/5 p-8 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-headline-md text-on-surface">{room.roomName}</h3>
                <div className="flex gap-4 mt-2 text-on-surface-variant font-caption">
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">person</span> 2 Guests</span>
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">king_bed</span> King Bed</span>
                </div>
              </div>
              <div className="text-right shrink-0 ml-4">
                <span className="block font-display-lg text-headline-sm text-primary">NAD {room.pricePerNight}</span>
                <span className="font-caption text-on-surface-variant">per night</span>
              </div>
            </div>
            <p className="text-on-surface-variant mb-6 line-clamp-2">{room.description}</p>
            <div className="flex gap-2 mb-8 flex-wrap">
              {parseAmenities(room.amenities).slice(0, 5).map((amenity: string, idx: number) => (
                <span key={idx} className="bg-surface-container px-3 py-1 rounded-full text-caption text-on-surface-variant border border-outline-variant">{amenity}</span>
              ))}
            </div>
          </div>
          <div className="flex gap-4">
            <Link to={`/rooms/${room.id}`} className="flex-1 text-center border border-secondary text-secondary py-3 rounded-lg font-label-md hover:bg-secondary/5 transition-colors">View Details</Link>
            <Link to={`/book/${room.id}`} className="flex-1 text-center bg-primary text-white py-3 rounded-lg font-label-md hover:shadow-lg active:scale-95 transition-all">Book Now</Link>
          </div>
        </div>
      </div>
    ))
  )}
</div>
</main>
{/* Footer */}
<footer className="w-full rounded-t-xl mt-section-gap bg-surface-container-low border-t border-outline-variant flex flex-col md:flex-row justify-between items-center px-margin-mobile md:px-margin-desktop py-12 gap-8">
<div className="flex flex-col items-center md:items-start gap-4">
<span className="font-display-lg text-headline-sm text-primary">CCK Overnight Stay</span>
<p className="font-body-md text-body-md text-on-surface-variant max-w-xs text-center md:text-left">Elevating your travel experience through curated comfort and timeless design.</p>
</div>
<div className="flex flex-wrap justify-center gap-8">
<a className="text-on-surface-variant font-body-md hover:text-secondary transition-colors" href="#">The Guesthouse</a>
<a className="text-primary font-body-md hover:text-secondary transition-colors" href="#">Suites</a>
<a className="text-on-surface-variant font-body-md hover:text-secondary transition-colors" href="#">Amenities</a>
<a className="text-on-surface-variant font-body-md hover:text-secondary transition-colors" href="#">Contact Us</a>
</div>
<div className="flex flex-col items-center md:items-end gap-4">
<div className="flex gap-4">
<span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors">social_leaderboard</span>
<span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors">photo_camera</span>
<span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors">alternate_email</span>
</div>
<p className="font-body-md text-body-md text-on-surface-variant">© 2024 CCK Overnight Stay. All rights reserved.</p>
</div>
</footer>

    </div>
  );
};

export default RoomListings;
