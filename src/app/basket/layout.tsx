import React from 'react';
import Navbar from '@/components/custom/Navbar';

export default function BasketLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className=" bg-[#F6F5FB]">
      <div className="w-full bg-white">
        <div className="max-w-screen-xl mx-auto px-8">
          <Navbar />
        </div>
      </div>
      <div className="max-w-screen-xl mx-auto px-8">
        {children}
      </div>
    </div>
  );
} 