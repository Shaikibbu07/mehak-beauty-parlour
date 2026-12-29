import React, { useEffect, useState } from 'react';
import { Award, CheckCircle2, Gift, Star, X } from 'lucide-react';
import { useParlour } from '../context/ParlourContext';
import { PARLOUR_INFO } from '../data/parlourData';
import { formatDisplayPhone } from '../utils/phone';

export const ReviewsPage: React.FC = () => {
  const { reviews, submitReview, offers, loggedInCustomerWallet } = useParlour();
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [serviceTag, setServiceTag] = useState('Signature Glow Facial');
  const [comment, setComment] = useState('');

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    submitReview({ customerName: name, rating, serviceTag, comment });
    setModalOpen(false);
    setName('');
    setComment('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-10 sm:px-6 sm:pt-7">
      {/* Header + Google Rating Card */}
      <div className="grid items-center gap-6 rounded-3xl border border-[#EFE4DA] bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF2F4] px-3.5 py-1 text-xs font-bold text-[#681026]">
            <Award className="h-3.5 w-3.5 text-[#C29140]" />
            Google Business Profile Verified
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold text-[#681026] sm:text-5xl">
            Real Guest Reviews &amp; Ratings
          </h1>
          <p className="mt-2 text-sm text-[#6B5E5A]">
            See why brides, working women, and families trust{' '}
            <strong>{PARLOUR_INFO.name}</strong> every month.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-900">
            <Gift className="h-4 w-4 text-amber-700" />
            Review Reward: Get ₹{offers.reviewRewardAmount} Wallet Credit instantly
            when you share your review!
          </div>
        </div>

        <div className="flex flex-col items-center justify-center rounded-2xl bg-[#FDF9F4] p-6 text-center lg:col-span-5">
          <p className="font-display text-6xl font-bold text-[#681026]">
            {PARLOUR_INFO.googleRating}
          </p>
          <div className="mt-2 flex gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="h-5 w-5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <p className="mt-2 text-xs font-semibold text-[#6B5E5A]">
            Based on {PARLOUR_INFO.googleReviewCount + reviews.length - 4}+ Google
            &amp; Website Reviews
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="mt-4 rounded-full bg-[#681026] px-6 py-3 text-xs font-bold text-white shadow-md hover:bg-[#4E0B1C]"
          >
            Give Us a Review (+₹{offers.reviewRewardAmount} Credit)
          </button>
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {reviews.map((r) => (
          <div
            key={r.id}
            className="flex flex-col justify-between rounded-2xl border border-[#EFE4DA] bg-white p-6 shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5">
                  {Array.from({ length: r.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF9F4] px-3 py-1 text-[11px] font-semibold text-[#681026]">
                  <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                  {r.source} Verified
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#681026]">
                “{r.comment}”
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[#F8F1EA] pt-3 text-xs">
              <span className="font-bold text-[#681026]">{r.customerName}</span>
              <span className="text-[#6B5E5A]">
                {r.serviceTag} · {r.date}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Give Review Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Share Your Experience"
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
          >
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 rounded-full p-1.5 text-[#6B5E5A] hover:bg-[#FDF9F4]"
              aria-label="Close review form"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="font-display text-3xl font-bold text-[#681026]">
              Share Your Experience
            </h3>
            <p className="mt-1 text-xs text-[#6B5E5A]">
              {loggedInCustomerWallet
                ? `Submitting adds ₹${offers.reviewRewardAmount} directly to your Wallet (${formatDisplayPhone(loggedInCustomerWallet.phone)}).`
                : `Login with your phone number to claim ₹${offers.reviewRewardAmount} Wallet credit!`}
            </p>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
              <div>
                <label className="text-xs font-semibold">Your Name *</label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Shreya Rao"
                  className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold">Service Taken</label>
                <input
                  type="text"
                  value={serviceTag}
                  onChange={(e) => setServiceTag(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold">Rating</label>
                <div className="mt-1 flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      aria-label={`Rate ${star} out of 5 stars`}
                      aria-pressed={star <= rating}
                      onClick={() => setRating(star)}
                      className="rounded-lg border border-[#EFE4DA] p-2"
                    >
                      <Star
                        className={`h-5 w-5 ${
                          star <= rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold">Your Review *</label>
                <textarea
                  required
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="How was the hygiene, staff friendliness, and result?"
                  className="mt-1 w-full rounded-xl border border-[#EFE4DA] px-3.5 py-2.5 text-sm outline-none focus:border-[#681026]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#681026] py-3 text-xs font-bold text-white hover:bg-[#4E0B1C]"
              >
                Submit Review &amp; Claim ₹{offers.reviewRewardAmount} Credit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
