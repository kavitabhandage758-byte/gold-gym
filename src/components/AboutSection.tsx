import { useState } from 'react';
import { Dumbbell } from 'lucide-react';
import { GENERATED_IMAGES } from '../config/business';

const ABOUT_HIGHLIGHTS = [
  {
    number: '01',
    title: 'Quality Workout Equipment',
    detail: 'Maintained free weights, racks, and resistance machines built for daily heavy use.',
  },
  {
    number: '02',
    title: 'Supportive Coaching',
    detail: 'Approachable guidance on lifting posture, safety, and steady progression.',
  },
  {
    number: '03',
    title: 'Motivating Atmosphere',
    detail: 'A focused training floor where consistency and discipline come first.',
  },
  {
    number: '04',
    title: 'Clean Training Environment',
    detail: 'Organized racks, clear floor lanes, and well-kept workout zones.',
  },
  {
    number: '05',
    title: 'Strength & Fitness Training',
    detail: 'Practical programs for muscle building, stamina, and overall daily fitness.',
  },
] as const;

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#080808] border-t border-white/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Copy + Highlights */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold mb-3">
                About Gold Gym · Gadag
              </p>
              <h2
                className="font-display font-bold uppercase tracking-tight text-white leading-[1.08] mb-6"
                style={{
                  fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                  textWrap: 'balance',
                }}
              >
                More Than A Gym. A Commitment To Yourself.
              </h2>
              <p className="text-base text-[#A0A0A0] leading-relaxed mb-10 max-w-xl">
                Gold Gym is a fitness destination for people who believe in
                discipline, consistency, and personal growth. Experience a
                motivating workout environment, quality fitness equipment, and
                supportive coaching.
              </p>
            </div>

            {/* Clean Hairline Highlight List */}
            <div className="border-t border-white/10">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div
                  key={item.number}
                  className="py-4 border-b border-white/10 flex items-baseline gap-4 sm:gap-6"
                >
                  <span className="font-mono text-xs text-[#D4AF37] tabular-nums shrink-0">
                    {item.number}.
                  </span>
                  <div>
                    <h3 className="font-sans text-base font-semibold text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#A0A0A0] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Balanced Editorial Imagery */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[380px] lg:min-h-full bg-[#151515] border border-white/10 overflow-hidden">
              {!imgError ? (
                <img
                  src={GENERATED_IMAGES.about}
                  alt="Coach spotting and guiding an athlete during deadlift training"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:absolute lg:inset-0 object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#151515] to-[#080808]">
                  <Dumbbell className="w-10 h-10 text-[#D4AF37] mb-3" />
                  <p className="font-display text-xl uppercase text-white">
                    Gold Gym Coaching
                  </p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080808] via-[#080808]/75 to-transparent p-6 sm:p-8">
                <p className="text-xs uppercase tracking-[0.18em] text-[#D4AF37] mb-1">
                  Betageri · Vidya Nagar · Gadag
                </p>
                <p className="text-sm text-white/90">
                  Built for steady progress — whether you are starting day one or refining heavy compound lifts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
