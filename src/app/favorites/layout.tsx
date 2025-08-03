"use client";

import React from "react";
import Navbar from "@/components/custom/Navbar";
import BasketCard from "@/components/custom/basket";

export default function FavoriteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className=" bg-[#F6F5FB]">
      {/* Navbar */}
      <Navbar />

      {/* Content Area */}
      <div className="flex justify-between  gap-6 px-4 py-7  mx-auto">
   

        {/* Mərkəz Kontent */}
        <main >{children}</main>

        {/* Sağ Panel: Səbət */}
        <aside className="pt-[14px] pr-5">
          <BasketCard />
        </aside>
      </div>
    </div>
  );
}
