"use client";

import React, { useState } from "react";
import {
  ArrowLeftOutlined,
  HeartOutlined,
  HeartFilled,
} from "@ant-design/icons";
import { IProducts } from "@/interface";
import { useBasket } from "@/stores/basketStore";
import { useFavoriteStore } from "@/stores/favoriteStore";

interface ProductDetailCardProps {
  product: IProducts;
  onBack: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

export default function ProductDetailCard({
  product,
  onBack,
  onToggleFavorite,
}: ProductDetailCardProps) {
  const [quantity, setQuantity] = useState(1);
  const { toggleFavorite, isFavorite } = useFavoriteStore();
  const { count, addToBasket, decrementFromBasket } = useBasket();

  const handleFavorite = () => {
    toggleFavorite(product);
  };

  const fav = isFavorite(product.id);

  const handleAdd = () => {
    addToBasket(product.id);
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow-md w-[560px] h-[420px] overflow-y-auto mx-auto mt-[86px]">
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-sm text-black bg-[#F5F5F5] px-4 py-2 rounded-md hover:bg-[#eaeaea]"
        >
          <ArrowLeftOutlined />
          geri qayıt
        </button>
        <button
          onClick={onToggleFavorite}
          className="text-[#1C1B33] text-xl hover:scale-110 transition"
        >
          <button onClick={handleFavorite}>
            {fav ? <HeartFilled className="text-red-500" /> : <HeartOutlined />}
          </button>
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Şəkil */}
        <div className="relative w-[100px] lg:w-[200px] h-[200px] rounded-full overflow-hidden bg-[#F9F9F9]">
          {product.img_url && product.img_url.trim() !== "" ? (
            <img
              src={product?.img_url}
              alt={product?.title}
              className="object-contain"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <img
                src="/nonProduct.svg"
                alt="No Image"
                width={60}
                height={60}
                className="opacity-50"
              />
            </div>
          )}
        </div>

        {/* Məhsul məlumatı */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h2 className="text-[26px] font-bold text-[#1C1B33] mb-2">
              {product.title}
            </h2>
            <p className="text-sm text-gray-600 mb-4">{product.description}</p>
            <span className="text-[18px] font-bold text-[#1C1B33] block mb-4">
              {product.price} AZN
            </span>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center bg-[#F5F5F5] px-3 py-1 rounded-full">
                <button
                  onClick={() => decrementFromBasket(product.id)}
                  className="text-lg text-black"
                >
                  –
                </button>
                <span className="mx-3 text-[14px] font-medium text-[#1C1B33]">
                  {count} kq
                </span>
                <button
                  onClick={() => addToBasket(product.id)}
                  className="text-lg text-gray-700"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={handleAdd}
            className="w-full bg-[#76CB4F] hover:bg-green-600 transition !text-white py-3 rounded-lg text-[16px] font-semibold"
          >
            Səbətə əlavə et
          </button>
        </div>
      </div>
    </div>
  );
}
