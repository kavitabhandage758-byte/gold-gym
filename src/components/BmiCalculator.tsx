import { useState, FormEvent } from 'react';
import { Activity, AlertCircle, MessageCircle, RotateCcw } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/business';

interface BmiResult {
  bmi: number;
  category: 'Underweight' | 'Normal Weight' | 'Overweight' | 'Obesity';
  summary: string;
  markerPercent: number;
  accentClass: string;
}

function classifyBmi(bmi: number): BmiResult {
  // Clamp scale visual marker between BMI 15 and 40
  const clamped = Math.min(40, Math.max(15, bmi));
  const markerPercent = ((clamped - 15) / (40 - 15)) * 100;

  if (bmi < 18.5) {
    return {
      bmi,
      category: 'Underweight',
      summary:
        'A BMI below 18.5 generally falls in the underweight range. Structured strength training and balanced nutrition coaching can support healthy weight and lean muscle gain.',
      markerPercent,
      accentClass: 'text-sky-300',
    };
  }
  if (bmi < 25) {
    return {
      bmi,
      category: 'Normal Weight',
      summary:
        'A BMI between 18.5 and 24.9 falls in the normal weight range. Consistent resistance and cardio training helps build functional strength, posture, and stamina.',
      markerPercent,
      accentClass: 'text-emerald-400',
    };
  }
  if (bmi < 30) {
    return {
      bmi,
      category: 'Overweight',
      summary:
        'A BMI between 25.0 and 29.9 falls in the overweight range. Combining progressive strength work with steady cardio conditioning supports long-term fitness.',
      markerPercent,
      accentClass: 'text-[#D4AF37]',
    };
  }
  return {
    bmi,
    category: 'Obesity',
    summary:
      'A BMI of 30.0 or higher falls in the obesity range. Low-impact conditioning and guided strength sessions can help you build sustainable daily movement habits.',
    markerPercent,
    accentClass: 'text-amber-400',
  };
}

export function BmiCalculator() {
  const [heightCm, setHeightCm] = useState<string>('175');
  const [weightKg, setWeightKg] = useState<string>('72');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BmiResult | null>(() => {
    const h = 175 / 100;
    return classifyBmi(72 / (h * h));
  });

  const validateAndCalculate = (hStr: string, wStr: string) => {
    const trimmedH = hStr.trim();
    const trimmedW = wStr.trim();

    if (!trimmedH || !trimmedW) {
      setError('Please enter both your height in cm and weight in kg.');
      setResult(null);
      return null;
    }

    const h = Number(trimmedH);
    const w = Number(trimmedW);

    if (!Number.isFinite(h) || !Number.isFinite(w)) {
      setError('Please enter valid numeric values for height and weight.');
      setResult(null);
      return null;
    }

    if (h <= 0 || w <= 0) {
      setError('Height and weight must be greater than zero.');
      setResult(null);
      return null;
    }

    if (h < 50 || h > 260) {
      setError('Please enter a realistic height between 50 cm and 260 cm.');
      setResult(null);
      return null;
    }

    if (w < 20 || w > 350) {
      setError('Please enter a realistic weight between 20 kg and 350 kg.');
      setResult(null);
      return null;
    }

    setError(null);
    const heightM = h / 100;
    const bmiValue = w / (heightM * heightM);
    const computed = classifyBmi(bmiValue);
    setResult(computed);
    return computed;
  };

  const handleHeightChange = (val: string) => {
    setHeightCm(val);
    validateAndCalculate(val, weightKg);
  };

  const handleWeightChange = (val: string) => {
    setWeightKg(val);
    validateAndCalculate(heightCm, val);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const computed = validateAndCalculate(heightCm, weightKg);
    if (!computed) return;

    const message = `Hello Gold Gym! I calculated my BMI on your website:\n- Height: ${heightCm} cm\n- Weight: ${weightKg} kg\n- Calculated BMI: ${computed.bmi.toFixed(1)} (${computed.category})\n\nI would like personalized fitness guidance and information about joining Gold Gym, Gadag.`;
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  const handleReset = () => {
    setHeightCm('');
    setWeightKg('');
    setError(null);
    setResult(null);
  };

  return (
    <section
      id="bmi"
      className="py-20 sm:py-28 bg-[#080808] border-t border-white/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Inputs */}
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold mb-3">
              Fitness Screening Tool
            </p>
            <h2
              className="font-display font-bold uppercase tracking-tight text-white leading-[1.08] mb-4"
              style={{
                fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
                textWrap: 'balance',
              }}
            >
              Know Your BMI. Understand Your Fitness Journey.
            </h2>
            <p className="text-sm sm:text-base text-[#A0A0A0] leading-relaxed mb-8">
              Enter your height and weight to calculate your Body Mass Index
              instantly using <span className="font-mono text-white">Weight (kg) / Height (m)²</span>.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#151515] border border-white/10 p-6 sm:p-8 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="bmi-height"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A0A0A0] mb-2"
                  >
                    Height (cm)
                  </label>
                  <input
                    id="bmi-height"
                    type="number"
                    inputMode="decimal"
                    min={50}
                    max={260}
                    step="0.5"
                    placeholder="e.g. 175"
                    value={heightCm}
                    onChange={(e) => handleHeightChange(e.target.value)}
                    className="w-full px-4 py-3 bg-[#080808] border border-white/15 text-white font-mono text-base tabular-nums placeholder:text-white/30 focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bmi-weight"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A0A0A0] mb-2"
                  >
                    Weight (kg)
                  </label>
                  <input
                    id="bmi-weight"
                    type="number"
                    inputMode="decimal"
                    min={20}
                    max={350}
                    step="0.5"
                    placeholder="e.g. 72"
                    value={weightKg}
                    onChange={(e) => handleWeightChange(e.target.value)}
                    className="w-full px-4 py-3 bg-[#080808] border border-white/15 text-white font-mono text-base tabular-nums placeholder:text-white/30 focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 bg-red-950/40 border border-red-500/40 text-red-200 text-sm"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={!result}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#D4AF37] text-[#080808] font-semibold text-xs sm:text-sm uppercase tracking-[0.1em] hover:bg-[#E5C158] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Get Personalized Fitness Guidance</span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset BMI calculator inputs"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 border border-white/15 text-[#A0A0A0] hover:text-white hover:border-white/30 text-xs uppercase tracking-[0.12em] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Visual BMI Readout & Scale */}
          <div className="lg:col-span-6">
            <div className="bg-[#151515] border border-white/10 p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-6">
                <div className="flex items-center gap-2.5">
                  <Activity className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />
                  <span className="text-xs uppercase tracking-[0.16em] text-[#A0A0A0] font-semibold">
                    Calculated Result
                  </span>
                </div>
                {result && (
                  <span className={`text-sm font-semibold ${result.accentClass}`}>
                    {result.category}
                  </span>
                )}
              </div>

              {result ? (
                <>
                  <div className="flex items-baseline gap-4 mb-8">
                    <span className="font-display text-6xl sm:text-7xl font-bold text-white tabular-nums leading-none">
                      {result.bmi.toFixed(1)}
                    </span>
                    <div className="text-xs text-[#A0A0A0] space-y-1">
                      <p className="uppercase tracking-[0.14em] text-white font-medium">
                        Body Mass Index
                      </p>
                      <p className="font-mono tabular-nums">
                        {heightCm} cm · {weightKg} kg
                      </p>
                    </div>
                  </div>

                  {/* Visual BMI Scale */}
                  <div className="mb-8">
                    <div className="relative h-3 w-full bg-[#080808] border border-white/10 overflow-visible flex">
                      <div
                        className="h-full bg-sky-400/70"
                        style={{ width: '14%' }}
                        title="Underweight (< 18.5)"
                      />
                      <div
                        className="h-full bg-emerald-500/75"
                        style={{ width: '26%' }}
                        title="Normal Weight (18.5 - 24.9)"
                      />
                      <div
                        className="h-full bg-[#D4AF37]/85"
                        style={{ width: '20%' }}
                        title="Overweight (25.0 - 29.9)"
                      />
                      <div
                        className="h-full bg-amber-500/80"
                        style={{ width: '40%' }}
                        title="Obesity (30.0+)"
                      />

                      {/* Live Indicator */}
                      <div
                        className="absolute -top-1.5 -bottom-1.5 w-1 bg-white shadow-[0_0_8px_rgba(255,255,255,0.85)] transition-all duration-300"
                        style={{ left: `calc(${result.markerPercent}% - 2px)` }}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="grid grid-cols-4 gap-2 mt-3 text-[11px] font-mono tabular-nums text-[#A0A0A0]">
                      <div>
                        <span className="block text-sky-300 font-sans font-medium">Underweight</span>
                        <span>&lt; 18.5</span>
                      </div>
                      <div>
                        <span className="block text-emerald-400 font-sans font-medium">Normal</span>
                        <span>18.5 – 24.9</span>
                      </div>
                      <div>
                        <span className="block text-[#D4AF37] font-sans font-medium">Overweight</span>
                        <span>25.0 – 29.9</span>
                      </div>
                      <div>
                        <span className="block text-amber-400 font-sans font-medium">Obesity</span>
                        <span>30.0+</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-[#D4D4D4] leading-relaxed mb-6">
                    {result.summary}
                  </p>
                </>
              ) : (
                <div className="py-12 text-center text-[#A0A0A0] text-sm">
                  Enter valid height and weight values to view your BMI score and visual scale.
                </div>
              )}

              {/* Educational Disclaimer (Non-Medical) */}
              <div className="border-t border-white/10 pt-5 text-xs text-[#A0A0A0] leading-relaxed">
                <strong className="text-white font-medium">Educational Note:</strong>{' '}
                BMI is a general screening measure and not a medical diagnosis or
                complete assessment of body composition or health. Athletes with
                higher muscle mass may register a higher BMI. Consult a qualified
                healthcare professional for medical evaluation.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
