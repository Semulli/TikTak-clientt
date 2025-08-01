import { ICampaign } from "@/interface";
import { ROUTER } from "@/constant/router";
import { useRouter } from "next/navigation";
import CompanyImage from "../../../../public/companyBanner.png";

interface Props {
  item: ICampaign;
}

export default function CampaignCard({ item }: Props) {
  const { push } = useRouter();
  const bgImage = item.img_url
    ? `url(${item.img_url})`
    : `url(${CompanyImage.src})`;
  return (
    <div
      className="flex-1 rounded-2xl p-6 text-white h-[250px] flex flex-col md:flex-row items-center justify-between relative overflow-hidden w-[727px]"
      style={{
        backgroundImage: `${bgImage}`,

        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-opacity-30 pointer-events-none" />
      <div className="z-10">
        <h2 className="text-3xl font-bold mb-3">{item.title}</h2>
        {item.description && <p className="text-xl mb-6">{item.description}</p>}
        <button
          className="bg-[#92D871] hover:bg-green-950 text-white px-5 py-2 rounded-md"
          onClick={() => push(ROUTER.CATEGORIES)}
        >
          Ətraflı
        </button>
      </div>
    </div>
  );
}
