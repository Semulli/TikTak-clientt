import React from "react";
import BasketImage from "../../../../public/emptyBasket.svg";
import Image from "next/image";

function EmptyBasket() {
  return (
    <div className="flex  flex-col justify-center items-center gap-[20px]  rounded-[10px] w-[350px] h-[430px] bg-white text-center px-4">
      <Image src={BasketImage} alt="basket image" />
      <h2 className="text-[24px] font-bold text-[#92D871]">Səbətiniz boşdur</h2>
      <p className="font-roboto font-normal text-[20px] tracking-normal text-center">
        Sifariş vermək üçün səbətinizə məhsul əlavə edin
      </p>
    </div>
  );
}

export default EmptyBasket;
