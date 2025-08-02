"use client";

import { useEffect, useState } from "react";
import { IProducts } from "@/interface";
import { getProducts } from "@/services/fetchDatas";

interface SearchParamsWrapperProps {
  children: (data: {
    filteredProducts: IProducts[];
    isLoading: boolean;
  }) => React.ReactNode;
}

export default function SearchParamsWrapper({
  children,
}: SearchParamsWrapperProps) {
  const [filteredProducts, setFilteredProducts] = useState<IProducts[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      setIsLoading(false);
      return;
    }

    const fetchProducts = async () => {
      try {
        setIsLoading(true);

        const params = new URLSearchParams(window.location.search);
        const categoryId = params.get("categoryId");
        const searchValue = params.get("search");

        const res = await getProducts(searchValue ?? "");
        const filtered = categoryId
          ? res.filter((el: IProducts) => el.category?.id === +categoryId)
          : res;

        setFilteredProducts(filtered);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return <>{children({ filteredProducts, isLoading })}</>;
}
