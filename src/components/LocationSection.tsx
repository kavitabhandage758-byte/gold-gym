import { APIProvider, AdvancedMarker, Map as GoogleMap, Pin } from '@vis.gl/react-google-maps';
import { MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  buildGoogleMapsDirectionsUrl,
  buildWhatsAppUrl,
} from '../config/business';

interface LocationSectionProps {
  googlePlaceId?: string;
}

export function LocationSection({ googlePlaceId }: LocationSectionProps) {
  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const directionsUrl = buildGoogleMapsDirectionsUrl(googlePlaceId);
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Gold Gym! Please share your exact landmark or gym visit timings in Betageri, Vidya Nagar, Gadag.',
  );

  return (
    <section
      id="location"
      className="py-20 sm:py-28 bg-[#080808] border-t border-white/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Info Column */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#151515] border border-white/10 p-6 sm:p-8">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold mb-3">
                Visit Gold Gym · Gadag
              </p>
              <h2
                className="font-display font-bold uppercase tracking-tight text-white leading-[1.08] mb-6"
                style={{
                  fontSize: 'clamp(1.85rem, 3vw, 2.5rem)',
                  textWrap: 'balance',
                }}
              >
                Find Us In Betageri, Vidya Nagar
              </h2>

              <div className="space-y-5 border-t border-white/10 pt-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#A0A0A0] mb-1">
                    Address
                  </p>
                  <p className="text-base text-white leading-relaxed">
                    {BUSINESS_INFO.address}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#A0A0A0] mb-1">
                    Call / WhatsApp
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-base font-mono text-[#D4AF37] hover:text-[#E5C158] transition-colors"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#A0A0A0] mb-1">
                    Instagram
                  </p>
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base text-white hover:text-[#D4AF37] transition-colors"
                  >
                    {BUSINESS_INFO.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D4AF37] text-[#080808] font-semibold text-xs uppercase tracking-[0.14em] hover:bg-[#E5C158] transition-colors"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-white/15 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-white/15 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Map Container */}
          <div className="lg:col-span-7 bg-[#151515] border border-white/10 overflow-hidden min-h-[400px] lg:min-h-full relative flex flex-col">
            {mapsApiKey ? (
              <div className="w-full h-[420px] lg:h-full min-h-[420px]">
                <APIProvider apiKey={mapsApiKey} language="en" region="IN">
                  <GoogleMap
                    defaultCenter={BUSINESS_INFO.coordinates}
                    defaultZoom={16}
                    mapId="DEMO_MAP_ID"
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    gestureHandling="cooperative"
                    className="w-full h-full"
                  >
                    <AdvancedMarker
                      position={BUSINESS_INFO.coordinates}
                      title={`${BUSINESS_INFO.name} — ${BUSINESS_INFO.address}`}
                    >
                      <Pin
                        background="#D4AF37"
                        borderColor="#080808"
                        glyphColor="#080808"
                      />
                    </AdvancedMarker>
                  </GoogleMap>
                </APIProvider>
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-between p-8 sm:p-10 bg-gradient-to-br from-[#151515] via-[#101010] to-[#080808]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-[#D4AF37] uppercase tracking-wider mb-2">
                      Plus Code · CMP5+27
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
                      Gold Gym — Gadag, Karnataka
                    </h3>
                  </div>
                  <div className="w-12 h-12 bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-[#D4AF37]" aria-hidden="true" />
                  </div>
                </div>

                <div className="my-8 py-6 border-y border-white/10 space-y-2">
                  <p className="text-base text-white font-medium">
                    {BUSINESS_INFO.address}
                  </p>
                  <p className="text-xs text-[#A0A0A0] leading-relaxed">
                    Click <strong className="text-white">Get Directions</strong> to launch turn-by-turn navigation directly in Google Maps.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#A0A0A0] leading-relaxed max-w-md">
                    Interactive embedded map activates automatically once{' '}
                    <code className="font-mono text-white/80">VITE_GOOGLE_MAPS_API_KEY</code>{' '}
                    is enabled in Google Maps settings.
                  </p>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#D4AF37] text-[#080808] font-semibold text-xs uppercase tracking-[0.12em] hover:bg-[#E5C158] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Navigation className="w-4 h-4" aria-hidden="true" />
                    <span>Open In Google Maps</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
