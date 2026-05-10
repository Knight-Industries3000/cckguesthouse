import React from 'react';
import { Link } from 'react-router-dom';

const BookingConfirmation = () => {
  return (
    <div className="bg-background text-on-surface font-body-md overflow-x-hidden">

{/* Header Shell (TopAppBar Reference) */}
<header className="fixed top-0 left-0 w-full z-50 glass-effect border-b border-white/20 shadow-sm">
<nav className="flex justify-between items-center px-margin-desktop py-4 max-w-container-max mx-auto">
<div className="font-headline-md text-headline-md text-primary tracking-tight">
        CCK Overnight Stay
      </div>
<div className="hidden md:flex gap-8">
<a className="text-on-surface-variant hover:text-secondary transition-colors duration-300 font-label-md text-label-md" href="#">The Guesthouse</a>
<a className="text-on-surface-variant hover:text-secondary transition-colors duration-300 font-label-md text-label-md" href="#">Suites</a>
<a className="text-on-surface-variant hover:text-secondary transition-colors duration-300 font-label-md text-label-md" href="#">Amenities</a>
</div>
</nav>
</header>
<main className="min-h-screen pt-32 pb-section-gap flex items-center justify-center relative overflow-hidden">
{/* Decorative background elements */}
<div className="absolute top-0 right-0 w-1/3 h-full bg-surface-container-low -z-10 opacity-50"></div>
<div className="absolute -bottom-20 -left-20 w-96 h-96 bg-secondary-fixed/10 rounded-full blur-3xl -z-10"></div>
<div className="w-full max-w-4xl px-margin-mobile md:px-margin-desktop">
<div className="grid md:grid-cols-12 gap-gutter items-center">
{/* Success Visual (Refined Leaf/Check Motif) */}
<div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left space-y-6">
<div className="relative w-32 h-32 flex items-center justify-center">
<div className="absolute inset-0 bg-secondary/10 rounded-full animate-pulse"></div>
<div className="relative bg-white p-6 rounded-full shadow-lg border border-surface-variant">
<span className="material-symbols-outlined text-secondary text-5xl" style="font-variation-settings: 'wght' 300;">
                eco
              </span>
</div>
{/* Smaller checkmark accent */}
<div className="absolute bottom-1 right-1 bg-primary text-white p-2 rounded-full shadow-md scale-75">
<span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
                check
              </span>
</div>
</div>
<div className="space-y-4">
<h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary leading-tight">
              Reservation Received
            </h1>
<div className="h-1 w-16 bg-secondary-container rounded-full mx-auto md:mx-0"></div>
</div>
</div>
{/* Content & Action */}
<div className="md:col-span-7 mt-8 md:mt-0">
<div className="glass-effect p-8 md:p-12 rounded-xl floating-shadow border border-white/40 space-y-8">
<p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              Thank you for booking with <span className="font-semibold text-primary">CCK Overnight Stay</span>. Your reservation request has been received by our guest relations team. 
            </p>
<div className="bg-surface-container-low p-6 rounded-lg space-y-4 border-l-4 border-secondary">
<p className="font-body-md text-body-md italic text-on-surface-variant">
                "Our team will contact you shortly via email or telephone to confirm your booking details and provide information regarding your personalized stay."
              </p>
</div>
<div className="pt-4 flex flex-col sm:flex-row gap-4">
<a className="bg-primary text-on-primary font-label-md text-label-md px-10 py-4 rounded-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 group" href="#">
                Back to Homepage
                <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">
                  arrow_right_alt
                </span>
</a>
<button className="border border-outline-variant text-on-surface-variant font-label-md text-label-md px-10 py-4 rounded-lg hover:bg-white hover:text-primary transition-all duration-300">
                View Reservation Details
              </button>
</div>
</div>
</div>
</div>
{/* Subtle Image Grid (Luxury Context) */}
<div className="mt-section-gap grid grid-cols-2 md:grid-cols-4 gap-4 opacity-80 hover:opacity-100 transition-opacity duration-700">
<div className="aspect-[4/5] rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
<img className="w-full h-full object-cover" data-alt="An ethereal high-angle shot of a boutique hotel's white limestone courtyard at dusk, featuring soft golden lighting and elegant contemporary furniture. The atmosphere is serene and luxurious, with clean lines and high-end architectural details that reflect a sophisticated minimalism. The lighting is low-key yet warm, creating deep, soft shadows." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqrsOxl7Pe23bg2GOGBBUUaMVBgUY7-sXCwNStp30KurPqkHAsZDYkJFll-rY83RKkcwDvyROSu9h9rct3r7V8fV3en92cAuCB4jabOAYXX7gpL_0ZK18xTk0UKz7VBWDU7EcNNNt7XxtIOaT5WXHZpAyRIsFGFNS5gEg2zyYUksRgjmNrlJGCLm_AYnh68Kyl_OVF_RQuURLNQuUUF7VwwTZGSBzv6PTFcMBDbK887gtXDtRjBY3QwErXC8V_q-IV1C8EVpHSlYOf"/>
</div>
<div className="aspect-[4/5] rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 mt-8">
<img className="w-full h-full object-cover" data-alt="A macro detail shot of a premium linen-covered bed with a single sprig of dried lavender resting on a crisp white pillow. The lighting is bright and airy, representing a pristine light-mode aesthetic. Soft beige and white tones dominate the frame, conveying a sense of curated, peaceful luxury in a high-end guesthouse setting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWhtIvRQOXk1G8WKOTsVBI0doT34JnnSYbXx0mnRN2TQinyUPukffX1Or084WM_A_1YJK6zRJJDvzcpmWWrTaxGkr0S00czp06qJ3YDSYSarMfdDac3dt8PPu3X7-ghg3Ytnfd13nMYBmxFcz3K2aXdNxHgI7nOuFLRV5-DSJJ1YtMWlDK2ytJGwmmh6BugOnxdU6bO7Kkcu6AIP_YcejwfyzMtF1xyEg38G5vmPWLjESfgYwAyitdi2uigV8C7FwxMjLOEl-joCCJ"/>
</div>
<div className="aspect-[4/5] rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
<img className="w-full h-full object-cover" data-alt="An elegant bathroom setting featuring a freestanding white soaking tub against a backdrop of soft beige marble tiles. Large windows allow natural sunlight to stream in, creating a high-key, luminous effect. The scene is accented by subtle gold hardware and a small wooden stool with artisanal toiletries, embodying a warm, sophisticated wellness retreat." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDmwJP2sLw4DK_4uebtyfyHicRWJ36H0xFiK1H4NNena9GwgU4IyaVuXhhdYunT1CIeSGM25x-70ljZ1lXqlTEW1NMiPgFUqInwzTmSBnjiLffkC1nzt8g59ARsyjtv_fLX7IVTjeVBqxVeDRlydZCePSugVJdbZxUL1tQaRyyGaXdTgCBXhCbgn4pp-lYmDRpr0aDCmThR5FM_r-2zYgSsDMhTZ2HxJ3mR3ONXGyWS9Cez9lrWbaf1i5B4YAtAuQcmVqLGPKGNOMJ"/>
</div>
<div className="aspect-[4/5] rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 mt-8">
<img className="w-full h-full object-cover" data-alt="A close-up of a glass of chilled sparkling water and a small plate of gourmet macarons served on a silver tray. The setting is a private terrace overlooking a lush garden at sunset. The lighting is golden and soft, emphasizing the textures of the food and the reflective surfaces of the tray, suggesting premium service and attention to detail." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAir99gRuahk6kf-WYEEbB9g6yw-jPus07-yf2q3L1muu14kEpzo9AK3QtFhT_cSVWRuuHgaYQEi-yUQcaRCzkThEzGorQvZTDYVbmes7w2NmfXL51xc4Mib4t-Ny87Syyhf3LmKSDtcuvyuo43LsmLPB2JKJdVwCDkvr5ibbflUg3354QyQ49oXxvs25dJddzb2uLmQGn6Ehuo9PZssvO0aHpq6GqLhYu5tI4KbIVz_VkHSFPcfgeQTb8gAn-3cDN-OD4irWjuGDjh"/>
</div>
</div>
</div>
</main>
{/* Footer Shell (Reference JSON) */}
<footer className="bg-surface-container-lowest w-full py-section-gap border-t border-surface-variant">
<div className="flex flex-col md:flex-row justify-between items-start px-margin-desktop max-w-container-max mx-auto gap-gutter">
<div className="space-y-4">
<div className="font-headline-sm text-headline-sm text-primary">CCK Overnight Stay</div>
<p className="font-body-md text-body-md text-on-surface-variant max-w-xs">
          A sanctuary of warmth and sophisticated modern living. Your home away from home.
        </p>
</div>
<div className="grid grid-cols-2 gap-x-12 gap-y-4">
<a className="text-on-surface-variant hover:text-primary underline decoration-gold transition-all font-body-md text-body-md" href="#">The Guesthouse</a>
<a className="text-on-surface-variant hover:text-primary underline decoration-gold transition-all font-body-md text-body-md" href="#">Suites</a>
<a className="text-on-surface-variant hover:text-primary underline decoration-gold transition-all font-body-md text-body-md" href="#">Amenities</a>
<a className="text-on-surface-variant hover:text-primary underline decoration-gold transition-all font-body-md text-body-md" href="#">Contact Us</a>
</div>
<div className="space-y-4 pt-8 md:pt-0">
<p className="font-body-md text-body-md text-on-surface-variant">
          © 2024 CCK Overnight Stay. All rights reserved.
        </p>
</div>
</div>
</footer>

    </div>
  );
};

export default BookingConfirmation;
