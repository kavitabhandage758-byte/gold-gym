import { useState } from 'react';
import { ArrowDown, ArrowRight, MessageCircle, Star } from 'lucide-react';
import {
  BUSINESS_INFO,
  GENERATED_IMAGES,
  buildWhatsAppUrl,
} from '../config/business';

interface HeroProps {
  googleRating: number;
  googleReviewCount: number;
}

export function Hero({ googleRating, googleReviewCount }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  const whatsappHeroUrl = buildWhatsAppUrl(
    'Hello Gold Gym! I am interested in joining your gym in Gadag. Please share the membership details.',
  );

  return (
    <section
      id="top"
      className="relative min-h-[92vh] w-full flex items-end pt-24 pb-16 sm:pb-20 overflow-hidden bg-[#080808]"
    >
      {/* Cinematic Strength-Training Backdrop */}
      <div className="absolute inset-0 z-0">
        {!imgError ? (
          <img
            src={GENERATED_IMAGES.hero}
            alt="Gold Gym Gadag strength-training interior with Olympic racks and barbells"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#151515] via-[#080808] to-[#1a160b]" />
        )}
        {/* Measured scrims for guaranteed WCAG AA contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/65 to-[#080808]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/90 via-[#080808]/45 to-transparent" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1200px] mx-auto w-full px-4 sm:px-6">
        <div className="max-w-3xl">
          {/* Verified Google Rating Line (Clean unboxed metadata, zero pills) */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#E5C158] font-medium mb-5 tracking-wide">
            <span className="inline-flex items-center gap-1.5 text-white tabular-nums">
              <Star className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" aria-hidden="true" />
              <strong className="font-semibold">{googleRating.toFixed(1)}/5</strong> Google Rating
            </span>
            <span className="text-white/30" aria-hidden="true">
              ·
            </span>
            <span className="text-[#D4AF37] tabular-nums">
              {googleReviewCount} Google Reviews
            </span>
            <span className="text-white/30" aria-hidden="true">
              ·
            </span>
            <span className="text-[#A0A0A0]">{BUSINESS_INFO.locality}</span>
          </div>

          {/* Display Headline */}
          <h1
            className="font-display font-bold uppercase tracking-tight text-white leading-[1.03] mb-6"
            style={{
              fontSize: 'clamp(2.5rem, 5.5vw, 4.75rem)',
              textWrap: 'balance',
            }}
          >
            Built Through Discipline.
            <span className="block text-[#D4AF37] mt-1">
              Defined By Strength.
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg text-[#D4D4D4] leading-relaxed max-w-xl mb-9">
            Your fitness journey starts here. Train harder, build confidence, and
            become stronger with Gold Gym, Gadag.
          </p>

          {/* 3 CTA Buttons with Clear Visual Hierarchy */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
            <a
              href="#membership"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#D4AF37] text-[#080808] font-semibold text-sm uppercase tracking-[0.1em] hover:bg-[#E5C158] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>Join Gold Gym</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#facilities"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-white/25 bg-[#080808]/60 text-white font-semibold text-sm uppercase tracking-[0.1em] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
            >
              Explore Our Facilities
            </a>

            <a
              href={whatsappHeroUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#D4AF37]/40 bg-[#151515]/80 text-[#D4AF37] font-semibold text-sm uppercase tracking-[0.1em] hover:bg-[#D4AF37] hover:text-[#080808] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat With Us</span>
            </a>
          </div>
        </div>

        {/* Subtle Animated Scroll Indicator */}
        <div className="mt-12 sm:mt-16 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-[#A0A0A0]">
          <span className="truncate max-w-md">{BUSINESS_INFO.address}</span>
          <a
            href="#about"
            aria-label="Scroll to About Gold Gym"
            className="inline-flex items-center gap-2 text-[#D4AF37] hover:text-[#E5C158] transition-colors whitespace-nowrap shrink-0"
          >
            <span className="uppercase tracking-[0.16em]">Scroll</span>
            <ArrowDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
