"use client";
import LoginForm from "@/components/common/Auth/LoginForm";
import Image from "next/image";
import Link from "next/link";
import {ROUTER} from "@/constant/router";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex">
      {/* Sol hissə */}
      <div className="w-1/2 flex flex-col relative" style={{ backgroundColor: '#92D871' }}>
        <h1 className="text-5xl font-bold text-gray-900 mt-12 ml-12 z-10 absolute top-0 left-0">TIK TAK</h1>
        <div className="flex-1 w-full h-full flex items-center justify-center">
          <div className="relative w-[1200px] h-[800px]
          ">
            <Image
              src="/strawberry.svg"
              alt="Strawberry"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>
      {/* Sağ hissə */}
      <div className="w-1/2 flex flex-col justify-center items-center bg-white">
        <div className="w-full max-w-[500px] flex flex-col items-center">
          {/* Tab-lar */}
          <div className="flex w-full mb-8 bg-gray-100 bg-opacity-30 shadow-xs">
            <Link
              href={ROUTER.LOGIN}
              className="flex-1 py-2 text-center font-medium border-b-4 border-[#92D871] bg-white bg-opacity-80 text-gray-900 transition-all"
            >
              Daxil ol
            </Link>
            <Link
              href="/register"
              className="flex-1 py-2 text-center font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-200 hover:bg-opacity-80 transition-all"
            >
              Qeydiyyatdan keç
            </Link>
          </div>
          {/* Form */}
          <LoginForm />
          {/* Alt info */}
          <p className="mt-4 text-sm text-gray-500 text-center">
            Hesabın yoxdursa <a href="/register" style={{ color: '#92D871' }} className="font-medium">Qeydiyyatdan keç</a>
          </p>
        </div>
      </div>
    </div>
  );
} 