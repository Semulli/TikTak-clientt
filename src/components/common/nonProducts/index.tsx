import React from "react";
import Image from "next/image";
import InformationCard from "../../../../public/nonProduct.svg";

function NonProductsCard() {
  return (
    <div className="bg-white rounded-xl mt-6 shadow-md p-6 flex  items-center justify-center  mx-auto">
      <Image
        src={InformationCard}
        alt="Məhsul yoxdur"
        width={30}
        height={30}
        className="w-[510px]"
      />
    </div>
  );
}

export default NonProductsCard;
