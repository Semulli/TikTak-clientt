"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import { useBasket } from "@/stores/basketStore";

const BasketItem: React.FC = () => {
  const { items, removeFromBasket, addToBasket, fetchBasket } = useBasket();

  useEffect(() => {
    fetchBasket();
  }, [fetchBasket]);

  const handleRemove = async (productId: number) => {
    await removeFromBasket(productId);
  };

  const handleIncrease = async (productId: number) => {
    await addToBasket(productId);
  };

  return (
    <div className="p-4 bg-[#FBFBFF] rounded-xl">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between mb-6 last:mb-0 border-b-[#F6F5FB] pb-4"
        >
          {/* Product Image */}
          {item.product.img_url && item.product.img_url.trim() !== '' ? (
            <img
              src={item.product.img_url}
              alt={item.product.title}
              width={80}
              height={80}
              className="rounded-lg object-cover"
            />
          ) : (
            <div className="w-[80px] h-[80px] bg-gray-100 rounded-lg flex items-center justify-center">
              <img 
                src="/nonProduct.svg" 
                alt="No Image" 
                width={40} 
                height={40}
                className="opacity-50"
              />
            </div>
          )}

          {/* Product Info */}
          <div className="ml-4 flex-1">
            <div className="text-[16px] font-semibold text-[#1C1B33]">
              {item.product.title}
            </div>
            <div className="text-sm text-[#5E5F6E]">{item.product.price} AZN</div>
          </div>

          {/* Quantity & Remove Controls */}
          <div className="flex items-center bg-[#92D871] rounded-xl px-2 py-1 gap-2">
            {/* Remove Button */}
            <button
              onClick={() => handleRemove(item.product.id)}
              className="bg-[#BFF09E] rounded-md p-2"
            >
              <Image src="/trash.svg" alt="Trash" width={20} height={20} />
            </button>

            {/* Quantity Display */}
            <span className="text-white font-bold px-2 select-none">
              {item.quantity}
            </span>

            {/* Increase Button */}
            <button
              onClick={() => handleIncrease(item.product.id)}
              className="bg-[#BFF09E] rounded-md p-2"
            >
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                <path
                  d="M12 6v12m6-6H6"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BasketItem;
