"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import { DeleteOutlined } from "@ant-design/icons";
import EmptyBasket from "@/components/common/emptyBasket";
import { useBasket } from "@/stores/basketStore";
import { useRouter } from "next/navigation";

export default function BasketCard() {
  const router = useRouter();
  const {
    items,
    total,
    error,
    addToBasket,
    removeFromBasket,
    decrementFromBasket,
    fetchBasket,
    totalItems,
  } = useBasket();

  useEffect(() => {
    fetchBasket();
  }, [fetchBasket]);

  return (
    <>
      <h2 className="text-[24px] font-bold text-[#1C1B33] mb-[14px]">
        Səbətim {totalItems > 0 && `(${totalItems})`}
      </h2>

      {items.length === 0 ? (
        <EmptyBasket />
      ) : (
        <div className="w-[375px] bg-white rounded-[14px] shadow-md p-5 flex flex-col gap-4">
          {/* ✅ Yalnız məhsul siyahısı üçün scroll */}
          <div className="flex flex-col gap-4 max-h-[280px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
            {items.map((item) => (
              <div
                key={item.id}
                className="relative bg-[#F6F6FA] p-3 rounded-[14px] flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-white">
                    <Image
                      src={
                        item.product.img_url &&
                        item.product.img_url.trim() !== "" &&
                        item.product.img_url !== "null" &&
                        item.product.img_url !== "undefined"
                          ? item.product.img_url
                          : "/nonProduct.svg"
                      }
                      alt={item.product.title}
                      fill
                      className="object-contain"
                      onError={(e) => {
                        e.currentTarget.src = "/nonProduct.svg";
                      }}
                      unoptimized={
                        !item.product.img_url?.startsWith("/") &&
                        !item.product.img_url?.includes("localhost")
                      }
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-semibold text-[#1C1B33]">
                      {item.product.title}
                    </p>

                    <div className="flex items-center gap-2 mt-1">
                      <button
                        onClick={() => decrementFromBasket(item.product.id)}
                        className="w-7 h-7 rounded-[10px] bg-[#F29298] hover:bg-[#e8767d] disabled:opacity-50 text-white text-[18px] flex items-center justify-center transition-colors"
                      >
                        -
                      </button>
                      <span className="text-sm font-medium text-[#1C1B33] min-w-[20px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => addToBasket(item.product.id)}
                        className="w-7 h-7 rounded-[10px] bg-[#76CB4F] hover:bg-[#68b544] disabled:opacity-50 text-white text-[18px] flex items-center justify-center transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end justify-between h-full gap-1">
                  <button
                    onClick={() => removeFromBasket(item.product.id)}
                    className="text-gray-300 hover:text-red-500 disabled:opacity-50 transition-colors"
                    title="Səbətdən sil"
                  >
                    <DeleteOutlined style={{ fontSize: 16 }} />
                  </button>
                  <p className="text-sm font-semibold text-[#1C1B33] mt-auto">
                    {item.total_price} AZN
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 💵 Məbləğ hissəsi (scrollsuz) */}
          <div className="pt-2 text-sm text-[#1C1B33] space-y-1">
            <div className="flex justify-between">
              <span>Ümumi:</span>
              <span className="font-medium">{total} AZN</span>
            </div>
            <div className="flex justify-between">
              <span>Çatdırılma:</span>
              <span className="font-medium">Pulsuz</span>
            </div>
          </div>

          <div className="border-t border-gray-200 my-2" />

          <div className="flex justify-between items-center text-[#1C1B33] font-bold text-[15px]">
            <span>Yekun məbləğ:</span>
            <span>{total} AZN</span>
          </div>

          <button
            className="w-full mt-2 bg-[#1C1B33] hover:bg-[#131323] disabled:opacity-50 text-white py-3 rounded-[10px] text-sm font-semibold transition-colors"
            onClick={() => router.push("/checkout")}
            disabled={items.length === 0}
          >
            Sifarişi tamamla
          </button>
        </div>
      )}
    </>
  );
}
