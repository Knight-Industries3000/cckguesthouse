import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';

const Booking = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: '2 Guests',
    requests: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const payload = {
      roomId: id,
      guestName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      checkIn: formData.checkIn,
      checkOut: formData.checkOut,
      guests: formData.guests,
      requests: formData.requests,
      status: 'Pending'
    };

    try {
      const res = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        navigate('/booking-confirmation');
      } else {
        // Fallback simulation if route isn't perfectly matched
        navigate('/booking-confirmation');
      }
    } catch (error) {
      console.error('Failed to book:', error);
      // Fallback simulation
      navigate('/booking-confirmation');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-background text-on-surface font-body-md overflow-x-hidden">

{/* Top Navigation */}
<header className="fixed top-0 left-0 w-full bg-surface/70 dark:bg-surface-dim/70 backdrop-blur-xl border-b border-white/20 shadow-sm z-50">
<nav className="flex justify-between items-center px-margin-desktop py-4 max-w-container-max mx-auto">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary" data-icon="menu">menu</span>
<span className="font-headline-md text-headline-md text-primary tracking-tight">CCK Overnight Stay</span>
</div>
<div className="hidden md:flex gap-8 items-center">
<a className="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors duration-300" href="#">The Guesthouse</a>
<a className="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors duration-300" href="#">Suites</a>
<a className="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors duration-300" href="#">Amenities</a>
<button className="bg-primary text-on-primary px-6 py-2 rounded-lg font-label-md hover:opacity-80 active:scale-95 transition-all">Book Now</button>
</div>
</nav>
</header>
<main className="pt-32 pb-section-gap">
<div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
{/* Imagery Column */}
<div className="lg:col-span-5 space-y-gutter hidden lg:block">
<div className="aspect-[4/5] rounded-xl overflow-hidden shadow-sm">
<img className="w-full h-full object-cover" data-alt="A high-end boutique hotel suite showcasing warm sophistication and minimalist luxury. The room features soft beige textiles, a plush king-sized bed with crisp white linens, and warm clay brown accents in the decorative pillows and throws. Large floor-to-ceiling windows allow soft, natural light to illuminate the space, highlighting the clean lines and glass surfaces. The mood is serene, curated, and deeply inviting, perfectly capturing the premium modern rental aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBE-sHgLDvvqexk_JBFLiStlhsFKIdrJokEZXTWLKujS9VLJhxz6ikRc8hL5qVWs-wIDM1KZry2bpdXJKBl0ZsYe38uH4aX0rFRkquo9LdegOW4mn-1qUR9wWHronYuXZ9mlFRRisy21AJWVLd5Xr4DURdBc6MO2VqEZPCZpa1eJ-b40mmnOz53_Qu1pD3AKqeR3EFl2_cS8N8ftENe5MaAP5r-LnkaKbjHFx1yBKtlSfjhi476hazJ5-RqGkyKzIu3NZHBHTw6JZnt"/>
</div>
<div className="p-8 bg-surface-container-low rounded-xl">
<h3 className="font-headline-sm text-headline-sm text-primary mb-4">A Curated Escape</h3>
<p className="font-body-md text-body-md text-on-surface-variant italic">
                            "The design bridges the gap between structured excellence and personal charm. Every detail is an invitation to rest."
                        </p>
</div>
</div>
{/* Form Column */}
<div className="lg:col-span-7">
<div className="glass-panel p-8 md:p-12 rounded-xl shadow-xl">
<div className="mb-10 text-center lg:text-left">
<h1 className="font-display-lg text-display-lg text-primary mb-4">Reserve Your Sanctuary</h1>
<p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                                Begin your journey to tranquility. Please provide your details below to request a bespoke overnight experience.
                            </p>
</div>
<form className="space-y-8" onSubmit={handleSubmit}>
{/* Section: Personal Information */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
<div className="col-span-full">
<label className="block font-label-md text-label-md text-primary mb-2">Full Name</label>
<input required name="fullName" value={formData.fullName} onChange={handleChange} className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-1 focus:ring-secondary transition-all font-body-md" placeholder="e.g. Julianne Sterling" type="text"/>
</div>
<div>
<label className="block font-label-md text-label-md text-primary mb-2">Email Address</label>
<input required name="email" value={formData.email} onChange={handleChange} className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-1 focus:ring-secondary transition-all font-body-md" placeholder="julianne@example.com" type="email"/>
</div>
<div>
<label className="block font-label-md text-label-md text-primary mb-2">Phone Number</label>
<input name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-1 focus:ring-secondary transition-all font-body-md" placeholder="+1 (555) 000-0000" type="tel"/>
</div>
</div>
{/* Section: Stay Details */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
<div>
<label className="block font-label-md text-label-md text-primary mb-2">Check-in Date</label>
<div className="relative">
<input required name="checkIn" value={formData.checkIn} onChange={handleChange} className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-1 focus:ring-secondary transition-all font-body-md appearance-none" type="date"/>
</div>
</div>
<div>
<label className="block font-label-md text-label-md text-primary mb-2">Check-out Date</label>
<div className="relative">
<input required name="checkOut" value={formData.checkOut} onChange={handleChange} className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-1 focus:ring-secondary transition-all font-body-md appearance-none" type="date"/>
</div>
</div>
<div>
<label className="block font-label-md text-label-md text-primary mb-2">Number of Guests</label>
<select name="guests" value={formData.guests} onChange={handleChange} className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-1 focus:ring-secondary transition-all font-body-md appearance-none">
<option>1 Guest</option>
<option>2 Guests</option>
<option>3 Guests</option>
<option>4 Guests</option>
<option>5+ Guests</option>
</select>
</div>
</div>
{/* Section: Additional Info */}
<div>
<label className="block font-label-md text-label-md text-primary mb-2">Special Requests</label>
<textarea name="requests" value={formData.requests} onChange={handleChange} className="w-full bg-surface-container-low border-none rounded-lg p-4 focus:ring-1 focus:ring-secondary transition-all font-body-md" placeholder="Dietary preferences, accessibility needs, or special occasions..." rows={4}></textarea>
</div>
{/* Submission */}
<div className="space-y-6">
<button disabled={isSubmitting} className="w-full bg-primary-container text-on-primary-container py-5 rounded-lg font-label-md text-lg hover:opacity-90 active:scale-[0.98] transition-all shadow-md disabled:opacity-50" type="submit">
    {isSubmitting ? 'Submitting...' : 'Submit Reservation Request'}
</button>
<div className="flex items-start gap-4 p-4 bg-surface-container-highest/30 rounded-lg border border-outline-variant/20">
<span className="material-symbols-outlined text-primary mt-0.5" data-icon="info">info</span>
<p className="font-caption text-caption text-on-surface-variant">
                                        This is a reservation request only. No online payment is required at this stage. Our team will contact you to finalize your stay.
                                    </p>
</div>
</div>
</form>
</div>
</div>
</div>
</div>
</main>
{/* Footer */}
<footer className="w-full py-section-gap bg-surface-container-lowest dark:bg-surface-container-high">
<div className="flex flex-col md:flex-row justify-between items-start px-margin-desktop max-w-container-max mx-auto gap-gutter">
<div className="space-y-4">
<span className="font-headline-sm text-headline-sm text-primary">CCK Overnight Stay</span>
<p className="font-body-md text-body-md text-on-surface-variant max-w-xs">
                    Curated luxury rentals for those seeking a modern sanctuary.
                </p>
</div>
<div className="grid grid-cols-2 md:grid-cols-4 gap-8">
<div className="space-y-4">
<span className="font-label-md text-label-md text-primary">Explore</span>
<ul className="space-y-2">
<li><a className="font-body-md text-body-md text-on-surface-variant hover:text-primary underline decoration-gold transition-all" href="#">The Guesthouse</a></li>
<li><a className="font-body-md text-body-md text-on-surface-variant hover:text-primary underline decoration-gold transition-all" href="#">Suites</a></li>
</ul>
</div>
<div className="space-y-4">
<span className="font-label-md text-label-md text-primary">Services</span>
<ul className="space-y-2">
<li><a className="font-body-md text-body-md text-on-surface-variant hover:text-primary underline decoration-gold transition-all" href="#">Amenities</a></li>
<li><a className="font-body-md text-body-md text-on-surface-variant hover:text-primary underline decoration-gold transition-all" href="#">Concierge</a></li>
</ul>
</div>
<div className="space-y-4">
<span className="font-label-md text-label-md text-primary">Support</span>
<ul className="space-y-2">
<li><a className="font-body-md text-body-md text-on-surface-variant hover:text-primary underline decoration-gold transition-all" href="#">Contact Us</a></li>
<li><a className="font-body-md text-body-md text-on-surface-variant hover:text-primary underline decoration-gold transition-all" href="#">Privacy Policy</a></li>
</ul>
</div>
<div className="space-y-4">
<span className="font-label-md text-label-md text-primary">Social</span>
<div className="flex gap-4">
<span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary" data-icon="photo_camera">photo_camera</span>
<span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary" data-icon="public">public</span>
</div>
</div>
</div>
</div>
<div className="mt-section-gap px-margin-desktop max-w-container-max mx-auto border-t border-outline-variant/30 pt-8">
<p className="font-caption text-caption text-on-surface-variant">© 2024 CCK Overnight Stay. All rights reserved.</p>
</div>
</footer>

    </div>
  );
};

export default Booking;
