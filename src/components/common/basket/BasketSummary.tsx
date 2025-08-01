"use client";
import React from "react";
import { useBasket } from "@/stores/basketStore";
import { useRouter } from "next/navigation";


const BasketSummary: React.FC = () => {
  // Store-dan bütün lazımi data və funksiyaları alırıq
  const {
    clearBasket,
    isEmpty,
    count,
    totalItems,
    formattedTotal,
  } = useBasket();

  const router = useRouter();

  const handleClearBasket = async () => {
    if (window.confirm("Səbəti təmizləmək istədiyinizdən əminsiniz?")) {
      await clearBasket();
    }
  };

  const handleCheckout = () => {
    if (count > 0 && !isEmpty) {
      router.push("/checkout");
    }
  };

  // Boş səbət üçün göstərim
if (isEmpty) {
  return (
    <>
      <div className="flex items-center justify-between px-0 pt-11 pb-2">
        <span className="text-lg font-bold text-[#232334]">Yekun məbləğ</span>
      </div>
      <div className="bg-white rounded-[10px] shadow w-[390px] h-[427px] flex flex-col items-center justify-center">
        <div className="text-center text-gray-500">
          <div className="text-lg mb-2">Səbətiniz boşdur</div>
          <button
            onClick={() => router.push("/products")}
            className="bg-[#92D871] hover:bg-[#7BC55A] !text-white px-4 py-2 rounded-lg transition-colors"
          >
            Məhsullara bax
          </button>
        </div>
      </div>
    </>
  );
}

  return (
    <>
      <div className="flex items-center justify-between px-0 pt-11 pb-2">
        <span className="text-lg font-bold text-[#232334]">Yekun məbləğ</span>
      </div>

      <div className="bg-white rounded-[10px] shadow w-[390px] h-[427px] flex flex-col justify-between">
        {/* Üst hissə - Hesablamalar */}
        <div className="px-8 pt-6 pb-4">
          <div className="space-y-3">
            {/* Məhsul sayı - Store-dan totalItems */}
            <div className="flex justify-between items-center text-gray-600">
              <span>Məhsul sayı</span>
              <span>{totalItems} ədəd</span>
            </div>

            {/* Ara xətt */}
            <hr className="border-gray-200" />

            {/* Ümumi məbləğ - Store-dan formattedTotal */}
            <div className="flex justify-between items-center text-lg">
              <span className="font-medium">Ümumi</span>
              <span className="font-medium">{formattedTotal}</span>
            </div>

            {/* Çatdırılma - Static olaraq pulsuz */}
            <div className="flex justify-between items-center text-lg">
              <span className="font-medium">Çatdırılma</span>
              <span className="font-medium text-green-600">Pulsuz</span>
            </div>

            {/* Ara xətt */}
            <hr className="border-gray-300" />
          </div>
        </div>

        {/* Alt hissə - Yekun və düymələr */}
        <div className="px-8 pb-8">
          {/* Yekun məbləğ - Store-dan formattedTotal */}
          <div className="flex justify-between items-center mb-6 p-3 bg-gray-50 rounded-lg">
            <span className="text-lg font-bold text-[#232334]">
              Yekun Məbləğ
            </span>
            <span className="font-bold text-2xl text-[#92D871]">
              {formattedTotal}
            </span>
          </div>

          {/* Düymələr */}
          <div className="space-y-3">
            {/* Sifarişi tamamla */}
            <button
              onClick={handleCheckout}
              disabled={isEmpty || count === 0}
              className={`
                w-full py-3 rounded-lg text-lg font-semibold transition-all duration-200
                ${
                  isEmpty || count === 0
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-[#92D871] hover:bg-[#7BC55A] !text-white shadow-md hover:shadow-lg"
                }
              `}
            >
              Sifarişi tamamla
            </button>

            {/* Səbəti təmizlə */}
            <button
              onClick={handleClearBasket}
              disabled={isEmpty || count === 0}
              className={`
                w-full py-2 rounded-lg text-sm font-medium transition-colors
                ${
                  isEmpty || count === 0
                    ? "text-gray-400 cursor-not-allowed"
                    : "text-gray-600 hover:text-red-500 hover:bg-red-50"
                }
              `}
            >
              Səbəti təmizlə
            </button>
          </div>

          {/* Təhlükəsizlik bildirişi */}
          <div className="mt-4 text-center">
            <div className="flex items-center justify-center gap-1 text-xs text-gray-500">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                  clipRule="evenodd"
                />
              </svg>
              Təhlükəsizlik ödəniş
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BasketSummary;
