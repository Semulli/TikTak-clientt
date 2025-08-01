"use client";
import React from "react";
import { Menu, Skeleton } from "antd";
import { UseCategories } from "@/hooks/useCategories";
import { useRouter, useSearchParams } from "next/navigation";
import '../../../app/globals.css';
import Breadcrumb from "@/components/custom/Breadcrumb";

interface MenuItem {
  key: string;
  label: string;
}

const SideBar = () => {
  const { categories, loading } = UseCategories();
  const searchParams = useSearchParams();
  const categoryName = searchParams.get("categoryName");
  const selectedCategoryId = searchParams.get("categoryId");

  const router = useRouter();
  const items: MenuItem[] = categories.map((cat) => ({
    key: String(cat.id),
    label: cat.name,
  }));
  return (
    <div>
      <div className="flex flex-col items-start gap-2 !mb-[1px]">
        <Breadcrumb category={categoryName || undefined} />
        <h1 className="text-2xl font-bold text-black">Kateqoriyalar</h1>
      </div>
     <div className="w-[250px] flex-shrink-0 bg-[#fff] p-[14px] rounded-xl shadow-md overflow-y-auto max-h-[300px]">
        {loading ? (
          <Skeleton active title={false} paragraph={{ rows: 6 }} />
        ) : (
          <Menu
            mode="vertical"
            selectable={true}
            selectedKeys={[selectedCategoryId || ""]}
            style={{
              color: "#000",
              border: "none",
            }}
            items={items}
            onClick={({ key }) => {
              const selectedCategory = categories.find(
                (cat) => cat.id === +key
              );
              const name = selectedCategory?.name || "Kateqoriya";
              const encodedName = encodeURIComponent(name);
              router.push(
                `/products?categoryName=${encodedName}&categoryId=${key}`
              );
            }}
          />
        )}
      </div>
    </div>
  );
};

export default SideBar;
