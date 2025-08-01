"use client";
import CampaignCarousel from "@/components/common/campaignCarousel"; // Swiper olan hissə
import CampaignCard from "@/components/common/campaignList";
import StatisticsSection from "@/components/common/StatisticsSection";
import { ICampaign } from "@/interface";
import Layout from "@/layout";

import { getCampaigns } from "@/services/fetchDatas";
import { useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
// import Image from "next/image";

export default function Home() {
  const [campaigns, setCampaigns] = useState<ICampaign[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await getCampaigns();
      if (res) {
        setCampaigns(res);
      }
    };
    fetchData();
  }, []);
  return (
    <Layout>
      <Toaster />
      <div className=" px-[30px] py-10">
        <section className=" mb-10">
          <CampaignCarousel campaigns={campaigns} />
        </section>

        <section className=" py-10">
          <h2 className="text-3xl pb-2 text-green-800 font-medium">
            Xüsusi təkliflər
          </h2>
          <p className="text-lg pb-10 text-green-800 font-medium">
            Tiktak da xüsusi yay endirimləri
          </p>

          <div className="relative   flex flex-col md:flex-row gap-6 flex-wrap">
            {campaigns.slice(-3, -1).map((item) => (
              <CampaignCard key={item.id} item={item} />
            ))}
          </div>
        </section>
        <section className="py-10">
          <StatisticsSection />
        </section>
      </div>
    </Layout>
  );
}
