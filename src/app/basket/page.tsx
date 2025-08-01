"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import BasketItem from "@/components/common/basket/BasketItem";
import BasketSummary from "@/components/common/basket/BasketSummary";
import { useBasket } from "@/stores/basketStore";
import Breadcrumb from "@/components/custom/Breadcrumb";

export default function BasketPage() {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  const {
    error,

    count,
    fetchBasket,
    clearBasket,
    isEmpty,
    items,
  } = useBasket();

  const firstCategory = items[0]?.product?.category?.name;

  // Client-side rendering üçün flag
  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const token = localStorage.getItem("access_token");
    if (!token) {
      router.push("/login");
      return;
    }

    fetchBasket();
  }, [isClient, fetchBasket, router]);

  const handleClearBasket = async () => {
    if (window.confirm("Səbəti təmizləmək istədiyinizdən əminsiniz?")) {
      await clearBasket();
    }
  };

  if (!isClient) {
    return (
      <div className="min-h-screen bg-[#F6F5FB] flex items-center justify-center">
        <div className="text-lg">Yüklənir...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#F6F5FB] flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 mb-4">{error}</div>
          <button
            onClick={() => fetchBasket()}
            className="bg-[#92D871] text-white px-4 py-2 rounded-lg"
          >
            Yenidən cəhd et
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F5FB] py-2">
      <div className="max-w-screen-xl mx-auto flex gap-6 items-start">
        {/* Left: Basket Section */}
        <div className="flex-1 min-w-0 w-[900px]">
          <Breadcrumb category={firstCategory || undefined} />

          <div className="flex items-center justify-between mt-6 mb-2">
            <div className="text-xl font-bold text-gray-800">
              Səbətim{" "}
              {count > 0 && (
                <span className="text-black">({count} məhsul)</span>
              )}
            </div>
            {!isEmpty && (
              <button
                className="text-m text-gray-400 hover:text-red-500 cursor-pointer transition-colors"
                onClick={handleClearBasket}
              >
                Səbəti təmizlə
              </button>
            )}
          </div>

          <div className="bg-white rounded-xl shadow p-8 min-h-[427px] w-full">
            {isEmpty ? (
              <div className="flex items-center justify-center h-full min-h-[350px]">
                <div className="text-center">
                  <div className="text-gray-500 text-lg mb-2">
                    Səbətiniz boşdur
                  </div>
                  <button
                    onClick={() => router.push("/products")}
                    className="bg-[#92D871] hover:bg-[#7BC55A] text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    Məhsullara bax
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <BasketItem />
              </div>
            )}
          </div>
        </div>

        {/* Right: Summary */}
        <div className="flex-shrink-0">
          <BasketSummary />
        </div>
      </div>
    </div>
  );
}
