"use client";
import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import NotFoundImage from "../../../public/notFound.svg"; // Düzgün path istifadə et
import Navbar from "@/components/custom/Navbar";

export default function NotFoundPage() {
  const router = useRouter();

  return (
    <div>
      <Navbar />
      <div className="flex flex-col pt-[30px] min-h-screen bg-[#F7F7FB] px-[30px]  ">
        <div className="bg-white px-5 rounded-xl shadow-md h-[500px] w-full text-center">
          <div className="flex flex-col items-center justify-center">
            <Image
              src={NotFoundImage}
              alt="404"
              width={400}
              height={400}
              className="mb-6"
            />
            <h1 className="text-5xl font-bold text-[#23263B] mb-4">404</h1>
            <p className="text-gray-700 text-lg mb-6">
              Səhifə tapılmadı, deyəsən bir problem baş verib!
            </p>
            <button
              onClick={() => router.back()}
              className="bg-[#92D871] text-white px-6 py-3 rounded-lg font-semibold text-sm hover:brightness-110 transition"
            >
              Geri qayıt
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
