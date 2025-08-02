import React from 'react';
import Navbar from '@/components/custom/Navbar';

export default function BasketLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className=" bg-[#F6F5FB]">
      <div className=" bg-white">
        <div className=" mx-auto">
          <Navbar />
        </div>
      </div>
      <div className=" mx-auto px-8">
        {children}
      </div>
    </div>
  );
} 