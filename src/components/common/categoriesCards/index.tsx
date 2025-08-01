"use client";
import { UseCategories } from "@/hooks/useCategories";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

export default function CategoriesCards() {
  const { categories } = UseCategories();
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      router.push("/");
      return;
    }
  }, [router]);

  return (
    <div className="flex flex-wrap justify-center gap-6 p-6 ">
      {categories.map((cat) => (
        <div
          key={cat.id}
          onClick={() =>
            router.push(
              `/products?categoryName=${encodeURIComponent(
                cat?.name
              )}&categoryId=${cat.id}`
            )
          }
          className="w-[160px] h-[160px] bg-white rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition duration-300 cursor-pointer group"
        >
          <div className="relative w-[90px] h-[90px] rounded-[10px] overflow-hidden  mx-auto mt-4">
            <img
              src={cat?.img_url}
              alt={cat?.name}
             
              className="rounded-[10px] object-contain mx-auto mt-4 bg-gray-100"
            />
          </div>
          <div className="p-2 flex flex-col items-center justify-center h-[84px]">
            <p className="font-semibold text-gray-800 text-xs text-center line-clamp-2">
              {cat?.name}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
