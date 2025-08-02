// "use client";
import Navbar from "@/components/custom/Navbar";
import SideBar from "@/components/custom/sideBar/sideBar";
import BasketCard from "@/components/custom/basket";
import Image from "next/image";
import React from "react";
import FruitBanner from "../../../public/meyve.svg";

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className=" bg-[#F6F5FB]">
      <div className=" bg-white">
        <div className=" mx-auto ">
          <Navbar />
        </div>
      </div>
      <div className=" mx-auto px-8 flex">
        {/* Left Column: Sidebar + Banner */}
        <aside className="flex flex-col gap-6 pt-6">
          <SideBar />
          <div className="rounded-lg overflow-hidden">
            <Image
              src={FruitBanner}
              alt="Fruit Banner"
              width={260}
              height={320}
              className="object-cover "
            />
          </div>
        </aside>
        {/* Mərkəz Kontent */}
        <main className="flex-1 mt-5">{children}</main>
        {/* Sağ Panel: Səbət */}
        <aside className=" pt-[65px]">
          <BasketCard />
        </aside>
      </div>
    </div>
  );
}
