import React, { useEffect, useState } from 'react';
import { Camera, CheckCircle2, Sparkles, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/parlourData';
import { GalleryItem } from '../types';

const CATEGORIES: ('All' | GalleryItem['category'])[] = [
  'All',
  'Interior',
  'Bridal',
  'Hair',
  'Facial & Glow',
  'Before & After',
  'Festival',
];

export const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | GalleryItem['category']>('All');
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const items =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-10 sm:px-6 sm:pt-7">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF2F4] px-3.5 py-1 text-xs font-bold text-[#681026]">
          <Camera className="h-3.5 w-3.5 text-[#C29140]" />
          Real Parlour Work &amp; Studio Space
        </span>
        <h1 className="mt-2 font-display text-4xl font-bold text-[#681026] sm:text-5xl">
          Bridal, Hair, Skin &amp; Studio Gallery
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#6B5E5A]">
          Explore our calm interiors, real client transformations, and festive
          work. All before-and-after and client photos are published strictly
          with customer permission.
        </p>
      </div>

      {/* Category tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              filter === cat
                ? 'bg-[#681026] text-white'
                : 'border border-[#EFE4DA] bg-white text-[#681026] hover:bg-[#FDF2F4]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setLightbox(item)}
            className="group flex h-full flex-col justify-start overflow-hidden rounded-3xl border border-[#EFE4DA] bg-white text-left shadow-xs transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative h-64 w-full shrink-0 overflow-hidden bg-[#F8F1EA]">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className={`h-full w-full object-cover ${
                  item.imagePosition || 'object-top'
                } transition duration-500 group-hover:scale-105`}
              />
              <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-[#681026] backdrop-blur-xs">
                {item.category}
              </span>
              {item.permissionApproved && (
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-medium text-white">
                  <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                  Client Permission Approved
                </span>
              )}
            </div>
            <div className="p-5">
              <h3 className="font-display text-2xl font-bold text-[#681026]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-[#6B5E5A]">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black"
              aria-label="Close photo"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightbox.image}
              alt={lightbox.title}
              className="max-h-[70vh] w-full object-cover"
            />
            <div className="p-6">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF2F4] px-3 py-1 text-xs font-bold text-[#681026]">
                <Sparkles className="h-3.5 w-3.5 text-[#C29140]" />
                {lightbox.category}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#681026]">
                {lightbox.title}
              </h3>
              <p className="mt-1 text-sm text-[#6B5E5A]">{lightbox.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
