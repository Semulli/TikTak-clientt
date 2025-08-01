"use client";
import { Props } from "@/interface";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import CompanyImage from "../../../../public/companyBanner.png";
import { ROUTER } from "@/constant/router";
import { useRouter } from "next/navigation";
export default function CampaignCarousel({ campaigns }: Props) {
  const { push } = useRouter();

  return (
    <Swiper
      modules={[Autoplay]}
      spaceBetween={24}
      slidesPerView={2}
      autoplay={{ delay: 4000 }}
     
    >
      {campaigns.map((item) => {
        const bgImage = item.img_url
          ? `url(${item.img_url})`
          : `url(${CompanyImage.src})`;

        return (
          <SwiperSlide key={item.id}>
            <div
              className="relative h-[250px] rounded-2xl text-white flex items-end overflow-hidden p-6"
              style={{
                backgroundImage: bgImage,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* Overlay */}
              <div className=" inset-0  bg-opacity-30 z-0" />
              {/* Content */}
              <div className="relative z-10">
                <h2 className="text-3xl font-bold mb-2">{item.title}</h2>
                {item.description && (
                  <p className="text-md mb-4 max-w-5xl line-clamp-2">
                    {item.description}
                  </p>
                )}
                <button
                  className="bg-[#92D871] hover:bg-green-950 text-white px-5 py-2 rounded-md text-sm font-semibold"
                  onClick={() => push(ROUTER.CATEGORIES)}
                >
                  Ətraflı
                </button>
              </div>
            </div>
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
}
