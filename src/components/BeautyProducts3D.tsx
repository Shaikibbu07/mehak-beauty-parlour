import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { useParlour } from '../context/ParlourContext';

interface ServiceHighlight3D {
  id: string;
  eyebrow: string;
  serviceTitle: string;
  startingPrice: number;
  duration: string;
  availability: string;
  serviceId: string;
  bgProductImage: string;
  highlights: string[];
}

const SERVICE_PILLARS: ServiceHighlight3D[] = [
  {
    id: 'pillar-skin',
    eyebrow: 'Facials & Skin Care',
    serviceTitle: 'Signature Glow & Korean Hydra Facials',
    startingPrice: 499,
    duration: '35 – 65 min',
    availability: 'Parlour & Home',
    serviceId: 'srv-fa-2',
    bgProductImage: '/images/3d-serum.jpg',
    highlights: [
      'Classic Fruit Clean-Up (₹499)',
      'Signature Glow Facial (₹1,199)',
      'Korean Glass Hydra Facial (₹2,499)',
    ],
  },
  {
    id: 'pillar-bridal',
    eyebrow: 'By MD Fatimah',
    serviceTitle: 'Bridal, Engagement & Party Makeup',
    startingPrice: 2499,
    duration: '75 – 180 min',
    availability: 'Parlour, Home & Venue',
    serviceId: 'srv-br-2',
    bgProductImage: '/images/3d-bridal-cosmetics.jpg',
    highlights: [
      'Soft Glam Party Makeup (₹2,499)',
      'Royal HD Bridal Package (₹14,999)',
      '30/60/90-Day Pre-Bridal Plans',
    ],
  },
  {
    id: 'pillar-hair',
    eyebrow: 'Hair & Spa Care',
    serviceTitle: 'Haircut, L’Oréal Spa & Keratin',
    startingPrice: 599,
    duration: '45 – 180 min',
    availability: 'Parlour & Home Spa',
    serviceId: 'srv-hr-2',
    bgProductImage: '/images/3d-hair-elixir.jpg',
    highlights: [
      'Signature Haircut & Blowdry (₹599)',
      'Deep Nourishing Hair Spa (₹999)',
      'Keratin & Smoothening (₹3,999+)',
    ],
  },
];

const Service3DBackdropCard: React.FC<{
  item: ServiceHighlight3D;
  onBookService: (serviceId: string) => void;
}> = ({ item, onBookService }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [hovered, setHovered] = useState(false);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), {
    stiffness: 200,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-9, 9]), {
    stiffness: 200,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <div style={{ perspective: 1100 }}>
      <motion.div
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          setHovered(false);
          x.set(0);
          y.set(0);
        }}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#EFE4DA] bg-white p-6 transition-shadow duration-300 hover:border-[#C29140] hover:shadow-[0_20px_44px_rgba(24,20,19,0.07)]"
      >
        {/* 3D Beauty Product styled softly as atmospheric background & hover pop */}
        <motion.div
          animate={{
            scale: hovered ? 1.08 : 1,
            y: hovered ? -6 : 0,
            opacity: hovered ? 0.34 : 0.22,
          }}
          transition={{ duration: 0.35 }}
          className="pointer-events-none absolute -right-6 -bottom-6 h-56 w-56 overflow-hidden rounded-full"
          style={{ transform: 'translateZ(12px)' }}
        >
          <img
            src={item.bgProductImage}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-white/30 to-white" />
        </motion.div>

        {/* Foreground Service Details */}
        <div className="relative z-10" style={{ transform: 'translateZ(26px)' }}>
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="font-semibold tracking-wider text-[#8A5D19] uppercase">
              {item.eyebrow}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF2F4] px-2.5 py-0.5 font-medium text-[#681026]">
              <Clock className="h-3 w-3 text-[#8A5D19]" />
              {item.duration}
            </span>
          </div>

          <h3 className="mt-3 min-h-[3.5rem] font-display text-2xl font-bold leading-snug text-[#681026]">
            {item.serviceTitle}
          </h3>
          <p className="mt-1 text-[11px] font-medium text-[#6B5E5A]">
            {item.availability}
          </p>

          <ul className="mt-4 space-y-2 text-xs text-[#524944]">
            {item.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C29140]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="relative z-10 mt-6 flex items-center justify-between border-t border-[#F3EDE8] pt-4"
          style={{ transform: 'translateZ(24px)' }}
        >
          <div>
            <span className="text-[10px] tracking-wider text-[#8D7B74] uppercase">
              Starting From
            </span>
            <p className="text-lg font-bold text-[#681026] tabular-nums">
              ₹{item.startingPrice.toLocaleString('en-IN')}
            </p>
          </div>
          <button
            onClick={() => onBookService(item.serviceId)}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#681026] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#4E0B1C]"
          >
            Book Service
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export const BeautyProducts3D: React.FC = () => {
  const { services, bookSingleService } = useParlour();

  const handleBook = (serviceId: string) => {
    const found = services.find((s) => s.id === serviceId) || services[0];
    bookSingleService(found);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#8A5D19] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Core Studio Specialties
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-[#681026] sm:text-4xl">
            Signature Treatments We Provide
          </h2>
        </div>
        <p className="max-w-xs text-xs text-[#6B5E5A]">
          Performed with authentic salon formulas by trained female beauticians
          at our studio or your home.
        </p>
      </div>

      <div className="mt-7 grid gap-6 md:grid-cols-3">
        {SERVICE_PILLARS.map((item) => (
          <Service3DBackdropCard
            key={item.id}
            item={item}
            onBookService={handleBook}
          />
        ))}
      </div>
    </section>
  );
};
