import { useState, FormEvent } from 'react';
import { ArrowRight, MessageCircle, Phone, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../config/business';

const TRAINING_GOALS = [
  'Strength Training',
  'Weight Training',
  'Cardio Training',
  'Muscle Building',
  'Personal Training',
  'General Fitness',
] as const;

export function MembershipSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState<string>(TRAINING_GOALS[0]);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const generalWhatsappUrl = buildWhatsAppUrl(
    'Hello Gold Gym! I am interested in joining your gym in Gadag. Please share the membership details.',
  );

  const handleEnquiry = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSent(false);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    if (!/^[0-9+\-\s]{8,16}$/.test(trimmedPhone)) {
      setError('Please enter a valid contact phone number.');
      return;
    }

    const message = `Hello Gold Gym! Membership Enquiry:\n- Name: ${trimmedName}\n- Phone: ${trimmedPhone}\n- Primary Focus: ${goal}\n\nPlease share membership details and timings at your Gadag facility.`;
    setSent(true);
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="membership"
      className="py-20 sm:py-28 bg-[#0c0c0c] border-t border-white/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="bg-[#151515] border border-[#D4AF37]/30 p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Conversion Copy */}
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold mb-3">
              Start Today · Gold Gym Gadag
            </p>
            <h2
              className="font-display font-bold uppercase tracking-tight text-white leading-[1.05] mb-5"
              style={{
                fontSize: 'clamp(2rem, 3.8vw, 3.25rem)',
                textWrap: 'balance',
              }}
            >
              Your Stronger Self Starts Here.
            </h2>
            <p className="text-base text-[#D4D4D4] leading-relaxed max-w-xl mb-8">
              Take the first step towards a stronger, healthier, and more
              disciplined lifestyle. Speak directly with our team in Betageri,
              Vidya Nagar for membership details, gym timings, and floor visits.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3.5">
              <a
                href={generalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#D4AF37] text-[#080808] font-semibold text-xs sm:text-sm uppercase tracking-[0.12em] hover:bg-[#E5C158] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Join Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-white/20 text-white font-semibold text-xs sm:text-sm uppercase tracking-[0.12em] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Contact For Membership</span>
              </a>

              <a
                href={generalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#D4AF37]/40 bg-[#080808] text-[#D4AF37] font-semibold text-xs sm:text-sm uppercase tracking-[0.12em] hover:bg-[#D4AF37] hover:text-[#080808] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

          {/* Right Quick Membership Enquiry Form */}
          <div className="lg:col-span-5 bg-[#080808] border border-white/10 p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold uppercase tracking-tight text-white mb-2">
              Quick Membership Enquiry
            </h3>
            <p className="text-xs text-[#A0A0A0] mb-5">
              Send your details directly to Gold Gym via WhatsApp ({BUSINESS_INFO.phoneDisplay}).
            </p>

            <form onSubmit={handleEnquiry} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#A0A0A0] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#151515] border border-white/15 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry-phone"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#A0A0A0] mb-1.5"
                >
                  Phone Number
                </label>
                <input
                  id="enquiry-phone"
                  type="tel"
                  required
                  placeholder="+91 98..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#151515] border border-white/15 text-white text-sm font-mono placeholder:text-white/30 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry-goal"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#A0A0A0] mb-1.5"
                >
                  Training Interest
                </label>
                <select
                  id="enquiry-goal"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#151515] border border-white/15 text-white text-sm focus:outline-none focus:border-[#D4AF37]"
                >
                  {TRAINING_GOALS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              {error && (
                <p role="alert" className="text-xs text-red-400">
                  {error}
                </p>
              )}

              {sent && (
                <p role="status" className="text-xs text-emerald-400 inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Opening WhatsApp with your enquiry details.</span>
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-[#D4AF37] text-[#080808] font-semibold text-xs uppercase tracking-[0.14em] hover:bg-[#E5C158] transition-colors cursor-pointer"
              >
                Send Enquiry On WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
