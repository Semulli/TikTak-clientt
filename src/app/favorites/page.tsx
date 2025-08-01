"use client";
import React, { useEffect } from "react";
import { useFavoriteStore } from "@/stores/favoriteStore";
import Image from "next/image";
import { useBasket } from "@/stores/basketStore";
import { HeartFilled } from "@ant-design/icons";

export default function FavoritesPage() {
  const { favorites, fetchFavorites, toggleFavorite } = useFavoriteStore();
  const { addToBasket, removeFromBasket, items } = useBasket();

  useEffect(() => {
    fetchFavorites();
  }, []);

  if (favorites.length === 0) {
    return (
      <div className="text-center mt-16 text-gray-500 text-lg">
        Hələ favoritləriniz yoxdur...
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4 text-[#1C1B33]">Siyahılarım</h2>
      <div className="flex items-start flex-wrap gap-5">
        {favorites.map((product) => {
          const basketItem = items.find((i) => i.product.id === product.id);
          const quantity = basketItem?.quantity ?? 0;

          return (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300 flex flex-col items-center text-center p-4 w-[155px]"
            >
              <div className="relative w-20 h-20 mb-3">
                {product.img_url && product.img_url.trim() !== "" ? (
                  <Image
                    src={product.img_url}
                    alt={product.title}
                    fill
                    className="object-contain rounded-full border border-gray-200"
                    unoptimized
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-full border border-gray-200">
                    <Image
                      src="/nonProduct.svg"
                      alt="No Image"
                      width={30}
                      height={30}
                      className="opacity-50"
                    />
                  </div>
                )}
              </div>

              <p className="font-[700] text-gray-900 text-[16px] line-clamp-2">
                {product.title}
              </p>
              <p className="text-[#000] text-[15px] mt-1">{product.price} AZN</p>

              {quantity === 0 ? (
                <button
                  onClick={() => addToBasket(product.id)}
                  className="mt-3 bg-[#76CB4F] hover:bg-green-600 text-white p-[10px] rounded-lg text-[14px]"
                >
                  Səbətə əlavə et
                </button>
              ) : (
                <div className="flex items-center gap-2 mt-3">
                  <button
                    onClick={() => removeFromBasket(product.id)}
                    className="bg-[#F19999] text-white rounded-full px-3 py-1 text-sm"
                  >
                    –
                  </button>
                  <div className="flex items-center bg-[#76CB4F] !text-white px-2 py-1 rounded-full text-sm font-semibold gap-2">
                    <span>{quantity} kq</span>
                    <button
                      onClick={() => addToBasket(product.id)}
                      className="text-white"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
