import Navbar from "@/components/custom/Navbar";
import Image from "next/image";
import React from "react";
import CompanyImage from "../../../public/banner.png";

export default function CategoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className=" bg-[#F6F5FB]">
      <div className=" bg-white">
          <Navbar />
      </div>
      <div className="flex ">
        <aside className="pt-[80px] pl-6">
          <Image
            src={CompanyImage}
            alt="Company banner"
            width={300}
            height={750}
            className="object-cover rounded-[10px]"
            priority
          />
        </aside>
        <main className="flex-1 py-[60px] pl-0">{children}</main>
      </div>
    </div>
  );
}
