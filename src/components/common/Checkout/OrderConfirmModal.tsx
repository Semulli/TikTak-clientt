import React, { useEffect, useState } from 'react';

interface OrderConfirmModalProps {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function OrderConfirmModal({ open, onConfirm, onCancel }: OrderConfirmModalProps) {
  const [seconds, setSeconds] = useState(179); // 2:59 = 179 seconds
  // const [hovered, setHovered] = useState<'confirm' | 'cancel' | null>(null);

  useEffect(() => {
    if (!open) return;
    setSeconds(179);
    const interval = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [open]);

  if (!open) return null;

  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  const timeStr = `${min}:${sec.toString().padStart(2, '0')}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 backdrop-blur-xs">
      <div className="bg-white rounded-2xl shadow-2xl px-12 py-10 flex flex-col items-center max-w-[420px] w-full relative animate-fadeIn">
        {/* Saat şəkli və ya SVG */}
        <div className="mb-6">
          {/* SVG və ya emoji */}
          <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="60" cy="60" r="50" fill="#EAF8E2" />
            <circle cx="60" cy="60" r="40" fill="#92D871" />
            <circle cx="60" cy="60" r="34" fill="white" />
            <rect x="57" y="36" width="6" height="28" rx="3" fill="#23263B" />
            <rect x="60" y="60" width="18" height="6" rx="3" fill="#23263B" transform="rotate(45 60 60)" />
            <circle cx="60" cy="60" r="4" fill="#23263B" />
            <path d="M35 45C40 35 55 20 80 30" stroke="#92D871" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
        <div className="text-2xl font-bold text-[#23263B] mb-2 text-center">Sifarişinizi təsdiqləyiniz</div>
        <div className="text-[#7D8592] text-base mb-8 text-center">vaxtın bitməsinə {timeStr} qaldı</div>
        <div className="flex gap-4 w-full">
          <button
            className={`flex-1 py-3 rounded-lg font-semibold text-lg transition
              bg-[#92D871] text-white hover:bg-[#7BC55A]`}
            onClick={onConfirm}
          >
            Təsdiqlə
          </button>
          <button
            className={`flex-1 py-3 rounded-lg font-semibold text-lg transition
              bg-white text-[#B0B7C3] hover:bg-[#F7F7FB] hover:text-[#8a929e]`}
            onClick={onCancel}
          >
            İndi yox
          </button>
        </div>
      </div>
    </div>
  );
} 