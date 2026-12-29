import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Award,
  Cake,
  Calendar,
  CheckCircle2,
  Crown,
  Gift,
  Smartphone,
  Users,
} from 'lucide-react';
import { CustomerWallet } from '../types';
import { useParlour } from '../context/ParlourContext';
import { MehakLogo } from './MehakLogo';

interface DigitalWalletCardProps {
  wallet: CustomerWallet;
  compact?: boolean;
}

export const DigitalWalletCard: React.FC<DigitalWalletCardProps> = ({
  wallet,
  compact = false,
}) => {
  const { showToast } = useParlour();

  const stampsTotal = 10;

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#231D1C] via-[#2E0914] to-[#120F0E] p-6 text-white shadow-xl ring-1 ring-white/10">
      <div className="pointer-events-none absolute -top-20 -right-16 h-52 w-52 rounded-full bg-[#E3B86B]/15 blur-3xl" />

      {/* Header */}
      <div className="relative flex items-start justify-between gap-3">
        <MehakLogo variant="compact" theme="dark" />

        <span className="inline-flex items-center gap-1 rounded-full border border-[#E3B86B]/35 bg-white/5 px-3 py-1 text-[11px] font-medium text-[#EBD2C5]">
          <Crown className="h-3 w-3 text-[#E3B86B]" />
          {wallet.vipTier} Member
        </span>
      </div>

      {/* Balance + QR */}
      <div className="relative mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] tracking-wider text-white/60 uppercase">
            Available Balance
          </p>
          <p className="mt-1 font-display text-5xl font-bold tracking-tight text-white tabular-nums">
            ₹{wallet.balance.toLocaleString('en-IN')}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2.5 text-xs text-white/75">
            <span className="font-medium text-white">{wallet.customerName}</span>
            <span>·</span>
            <span>Valid till {wallet.expiryDate}</span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-white/80">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/8 px-2.5 py-1">
              <Award className="h-3 w-3 text-[#E3B86B]" />
              {wallet.points} pts
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/8 px-2.5 py-1">
              <Users className="h-3 w-3 text-[#E3B86B]" />
              {wallet.familyMembers.length} Family
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/8 px-2.5 py-1">
              <Gift className="h-3 w-3 text-[#E3B86B]" />
              {wallet.referralCode}
            </span>
          </div>
        </div>

        <div
          data-qr-box="true"
          className="flex flex-col items-center self-start rounded-2xl bg-white p-2.5 text-[#681026] sm:self-auto"
        >
          <QRCodeSVG
            value={`MBPWALLET|${wallet.id}|${wallet.phone}`}
            size={compact ? 80 : 96}
            fgColor="#681026"
            bgColor="#FFFFFF"
          />
          <p className="mt-1 font-mono text-[10px] font-semibold tracking-wider text-[#6B5E5A]">
            {wallet.id}
          </p>
        </div>
      </div>

      {/* Due & Birthday */}
      <div className="relative mt-5 grid gap-2 rounded-2xl bg-white/5 px-3.5 py-2.5 text-[11px] text-white/80 sm:grid-cols-2">
        <span className="flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5 text-[#E3B86B]" />
          Next Due: {wallet.nextDueService || 'Glow Facial'}
        </span>
        <span className="flex items-center gap-1.5">
          <Cake className="h-3.5 w-3.5 text-[#E3B86B]" />
          Birthday Month: {wallet.birthdayMonth}
        </span>
      </div>

      {/* Stamp Progress */}
      <div className="relative mt-4 rounded-2xl bg-white/5 p-3.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-white/90">
            Visit Stamps ({wallet.stamps}/10)
          </span>
          <span className="text-[#E3B86B]">
            {wallet.stamps < 5
              ? `${5 - wallet.stamps} to Free Threading`
              : wallet.stamps < 10
              ? `${10 - wallet.stamps} to Free Clean-Up`
              : 'Free Clean-Up Ready'}
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-5 gap-1.5 sm:grid-cols-10">
          {Array.from({ length: stampsTotal }).map((_, idx) => {
            const num = idx + 1;
            const filled = num <= wallet.stamps;
            return (
              <div
                key={num}
                className={`flex h-7 items-center justify-center rounded-lg border text-[10px] font-semibold ${
                  filled
                    ? 'border-[#E3B86B] bg-[#C29140] text-white'
                    : 'border-white/10 bg-white/5 text-white/40'
                }`}
              >
                {filled ? <CheckCircle2 className="h-3.5 w-3.5" /> : num}
              </div>
            );
          })}
        </div>
      </div>

      {!compact && (
        <div className="relative mt-4 flex flex-wrap gap-2">
          <button
            onClick={() =>
              showToast(`Apple Wallet pass (${wallet.id}) ready to add!`)
            }
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-white/10 py-2.5 text-xs font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/20"
          >
            <Smartphone className="h-3.5 w-3.5 text-[#E3B86B]" />
            Add to Apple Wallet
          </button>
          <button
            onClick={() =>
              showToast(`Google Wallet pass (${wallet.id}) saved!`)
            }
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-white py-2.5 text-xs font-semibold text-[#681026] transition hover:bg-[#FDF2F4]"
          >
            <Smartphone className="h-3.5 w-3.5 text-[#C29140]" />
            Save to Google Wallet
          </button>
        </div>
      )}
    </div>
  );
};
