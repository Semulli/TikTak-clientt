"use client";

import React, { useEffect, useState } from "react";
import { Menu, Skeleton } from "antd";
import type { MenuProps } from "antd";
import { UseCategories } from "@/hooks/useCategories";
import { useRouter } from "next/navigation";
import "../../../app/globals.css";
import Breadcrumb from "@/components/custom/Breadcrumb";

const SideBar = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(
    null
  );
  const [categoryName, setCategoryName] = useState<string | null>(null);

  const { categories, loading } = UseCategories();
  const router = useRouter();

  // SSR uyğun query oxuma və dinamik refresh
  useEffect(() => {
    const updateParamsFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const selectedCategoryid = params.get("categoryId");
      const categoryName = params.get("categoryName");

      setSelectedCategoryId(selectedCategoryid);
      setCategoryName(categoryName);
    };

    // İlk mount zamanı oxu
    updateParamsFromUrl();

    // Route dəyişəndə oxu
    window.addEventListener("popstate", updateParamsFromUrl);

    // Push & replace üçün öz event-lər yarat (çünki native olaraq yoxdur)
    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;

    const fireChangeEvent = () => {
      const event = new Event("popstate");
      window.dispatchEvent(event);
    };

    history.pushState = function (...args) {
      originalPushState.apply(this, args);
      fireChangeEvent();
    };

    history.replaceState = function (...args) {
      originalReplaceState.apply(this, args);
      fireChangeEvent();
    };

    // Cleanup
    return () => {
      window.removeEventListener("popstate", updateParamsFromUrl);
      history.pushState = originalPushState;
      history.replaceState = originalReplaceState;
    };
  }, []);

  const items: MenuProps["items"] = categories.map((cat) => ({
    key: String(cat.id),
    label: cat.name,
  }));

  return (
    <div>
      <div className="flex flex-col items-start gap-2 !mb-[1px]">
        <Breadcrumb category={categoryName || undefined} />
        <h1 className="text-2xl font-bold text-black">Kateqoriyalar</h1>
      </div>

      <div className="w-[250px] flex-shrink-0 bg-[#fff] p-[10px] rounded-xl shadow-md overflow-y-auto h-[290px]">
        {loading ? (
          <Skeleton active title={false} paragraph={{ rows: 6 }} />
        ) : (
          <Menu
            mode="vertical"
            selectable
            selectedKeys={[selectedCategoryId || ""]}
            className="custom-menu"
            style={{ border: "none", color: "#000" }}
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
