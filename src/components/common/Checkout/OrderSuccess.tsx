"use client";
import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import SuccessImage from "../../../../public/success.svg";
import Navbar from "@/components/custom/Navbar";

export default function OrderSuccess() {
  const router = useRouter();

  return (
    <div>
      <div className="flex flex-col pt-[30px] min-h-screen bg-[#F7F7FB] px-[30px]  ">
        <div className="bg-white px-5 rounded-xl shadow-md h-[500px] w-full text-center">
          <div className="flex flex-col items-center justify-center">
            <Image
              src={SuccessImage}
              alt="404"
              width={200}
              height={200}
              className="m-6"
            />
            <h1 className="text-[28px] font-bold text-[#23263B] mb-4">
              Sifariş uğurla tamamlandı
            </h1>
            <p className="text-gray-700 font-[300] text-lg mb-6">
              Əməkdaşlarımız sizinlə əlaqə saxlayıb sifarişinizi göndərəcəklər.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
