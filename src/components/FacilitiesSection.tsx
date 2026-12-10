import { useState } from 'react';
import { ArrowUpRight, Dumbbell } from 'lucide-react';
import { FACILITIES, FacilityItem } from '../data/facilities';
import { buildWhatsAppUrl } from '../config/business';

function FacilityCard({ item }: { item: FacilityItem }) {
  const [imgError, setImgError] = useState(false);

  const enquiryUrl = buildWhatsAppUrl(
    `Hello Gold Gym! I would like to know more about ${item.title} at your Gadag fitness center.`,
  );

  return (
    <article
      className={`group relative bg-[#151515] border border-white/10 hover:border-[#D4AF37]/60 transition-colors duration-200 overflow-hidden flex flex-col justify-end ${
        item.featured ? 'md:col-span-2 min-h-[380px] sm:min-h-[420px]' : 'min-h-[340px]'
      }`}
    >
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        {!imgError ? (
          <img
            src={item.image}
            alt={item.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1b1b1b] to-[#0c0c0c]">
            <Dumbbell className="w-10 h-10 text-[#D4AF37]/60" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/75 to-[#080808]/20" />
      </div>

      {/* Card Body */}
      <div className="relative z-10 p-6 sm:p-8 flex flex-col justify-between h-full">
        <div className="flex items-center justify-between text-xs text-[#D4AF37] font-mono">
          <span>{item.index}</span>
          <span className="text-[#A0A0A0] font-sans tracking-wide truncate max-w-[75%]">
            {item.focusArea}
          </span>
        </div>

        <div className="mt-auto pt-12">
          <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
            {item.title}
          </h3>
          <p className="text-sm text-[#D4D4D4] leading-relaxed mb-5 max-w-xl">
            {item.description}
          </p>
          <a
            href={enquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#D4AF37] hover:text-[#E5C158] transition-colors focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
          >
            <span>Enquire About {item.title}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function FacilitiesSection() {
  return (
    <section
      id="facilities"
      className="py-20 sm:py-28 bg-[#0c0c0c] border-t border-white/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold mb-3">
              Training Zones &amp; Programs
            </p>
            <h2
              className="font-display font-bold uppercase tracking-tight text-white leading-[1.08]"
              style={{
                fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              Our Fitness Facilities
            </h2>
          </div>
          <p className="text-sm text-[#A0A0A0] max-w-md leading-relaxed">
            Dedicated training areas equipped for heavy strength work,
            hypertrophy, cardiovascular conditioning, and guided personal sessions.
          </p>
        </div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FACILITIES.map((facility) => (
            <FacilityCard key={facility.id} item={facility} />
          ))}
        </div>
      </div>
    </section>
  );
}
