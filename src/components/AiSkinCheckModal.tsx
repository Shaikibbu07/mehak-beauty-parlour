import React, { useEffect, useState } from 'react';
import { Camera, CheckCircle2, Sparkles, Upload, X } from 'lucide-react';
import { useParlour } from '../context/ParlourContext';

interface AiSkinCheckModalProps {
  open: boolean;
  onClose: () => void;
  initialConcern?: 'Glow' | 'Tan & Dullness' | 'Dryness' | 'Sensitive';
}

export const AiSkinCheckModal: React.FC<AiSkinCheckModalProps> = ({
  open,
  onClose,
  initialConcern,
}) => {
  const { services, bookSingleService } = useParlour();
  const [selfiePreview, setSelfiePreview] = useState<string | null>(null);
  const [skinConcern, setSkinConcern] = useState<'Glow' | 'Tan & Dullness' | 'Dryness' | 'Sensitive'>(
    initialConcern || 'Glow'
  );
  const [budget, setBudget] = useState<'Under ₹700' | '₹700 – ₹1,500' | '₹1,500+'>('₹700 – ₹1,500');
  const [analyzed, setAnalyzed] = useState(false);

  useEffect(() => {
    if (open && initialConcern) {
      setSkinConcern(initialConcern);
      setAnalyzed(false);
    }
  }, [open, initialConcern]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelfiePreview(URL.createObjectURL(file));
      setAnalyzed(false);
    }
  };

  const recommended = (() => {
    if (budget === 'Under ₹700') {
      return services.find((s) => s.id === 'srv-fa-1') || services[4];
    }
    if (skinConcern === 'Tan & Dullness' && budget === '₹1,500+') {
      return services.find((s) => s.id === 'srv-fa-3') || services[6];
    }
    if (skinConcern === 'Tan & Dullness') {
      return services.find((s) => s.id === 'srv-fa-4') || services[7];
    }
    return services.find((s) => s.id === 'srv-fa-2') || services[5];
  })();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="AI Skin Check"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-full p-1.5 text-[#6B5E5A] hover:bg-[#FDF9F4]"
          aria-label="Close AI Skin Check"
        >
          <X className="h-5 w-5" />
        </button>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF2F4] px-3 py-1 text-xs font-bold text-[#681026]">
          <Sparkles className="h-3.5 w-3.5 text-[#C29140]" />
          AI Skin Check &amp; Service Recommender
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold text-[#681026]">
          Find Your Ideal Facial in 15 Seconds
        </h2>
        <p className="mt-1 text-xs text-[#6B5E5A]">
          Upload a selfie (stays privately on your device) or pick your concern
          &amp; budget. Final skin advice is always given by our senior
          beautician in parlour.
        </p>

        <div className="mt-5 space-y-4">
          {/* Selfie Upload */}
          <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-dashed border-[#C29140] bg-[#FDF9F4] p-4">
            <div className="flex items-center gap-3">
              {selfiePreview ? (
                <img
                  src={selfiePreview}
                  alt="Selfie preview"
                  className="h-14 w-14 rounded-xl object-cover"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#681026]">
                  <Camera className="h-5 w-5" />
                </div>
              )}
              <div>
                <p className="text-xs font-bold text-[#681026]">
                  {selfiePreview ? 'Selfie Ready for Quick Check' : 'Optional: Upload Selfie'}
                </p>
                <p className="text-[11px] text-[#6B5E5A]">
                  100% private · Processed locally in browser
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#681026] shadow-xs">
              <Upload className="h-3.5 w-3.5" /> Choose
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {/* Concern */}
          <div>
            <p className="text-xs font-semibold text-[#681026]">Primary Skin Goal</p>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {(['Glow', 'Tan & Dullness', 'Dryness', 'Sensitive'] as const).map(
                (c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      setSkinConcern(c);
                      setAnalyzed(false);
                    }}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      skinConcern === c
                        ? 'bg-[#681026] text-white'
                        : 'border border-[#EFE4DA] bg-[#FDF9F4]'
                    }`}
                  >
                    {c}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Budget */}
          <div>
            <p className="text-xs font-semibold text-[#681026]">Comfort Budget</p>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {(['Under ₹700', '₹700 – ₹1,500', '₹1,500+'] as const).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => {
                    setBudget(b);
                    setAnalyzed(false);
                  }}
                  className={`rounded-xl border py-2 text-xs font-semibold ${
                    budget === b
                      ? 'border-[#681026] bg-[#FDF2F4] text-[#681026]'
                      : 'border-[#EFE4DA]'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setAnalyzed(true)}
            className="w-full rounded-full bg-[#681026] py-3 text-xs font-bold text-white hover:bg-[#4E0B1C]"
          >
            Check My Skin &amp; Suggest Treatment
          </button>

          {analyzed && recommended && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                Suggested Match ({skinConcern} · {budget})
              </div>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#681026]">
                {recommended.name} — ₹{recommended.price.toLocaleString('en-IN')}
              </h3>
              <p className="mt-1 text-xs text-[#6B5E5A]">{recommended.description}</p>
              <p className="mt-2 text-[11px] italic text-[#681026]">
                * Preliminary guide only. Senior esthetician Meera/MD Fatimah will
                confirm suitability in person before starting.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  bookSingleService(recommended);
                }}
                className="mt-3 w-full rounded-full bg-[#681026] py-2.5 text-xs font-semibold text-white"
              >
                Book {recommended.name} Now
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
