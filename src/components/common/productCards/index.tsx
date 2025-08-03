"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getProducts } from "@/services/fetchDatas";
import { IProducts } from "@/interface";
import NonProductsCard from "../nonProducts";
import { useBasket } from "@/stores/basketStore";

interface ProductsCardsProps {
  onSelect: (id: number) => void;
}

export default function ProductsCards({ onSelect }: ProductsCardsProps) {
  const [filteredProducts, setFilteredProducts] = useState<IProducts[]>([]);
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [searchValue, setSearchValue] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { items, addToBasket, decrementFromBasket } = useBasket();

  // URL-dən parametrləri al
  useEffect(() => {
    const updateParams = () => {
      const params = new URLSearchParams(window.location.search);
      const cid = params.get("categoryId");
      const search = params.get("search");

      setCategoryId(cid);
      setSearchValue(search);
    };

    updateParams();
    window.addEventListener("popstate", updateParams);

    return () => {
      window.removeEventListener("popstate", updateParams);
    };
  }, []);

  // Məhsulları fetch et
  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (!token) return;

    const fetchProducts = async () => {
      setIsLoading(true);
      try {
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
  }, [categoryId, searchValue]);

  const handleAdd = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    addToBasket(id);
  };

  const handleRemove = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    decrementFromBasket(id);
  };

  // Loading UI
  if (isLoading) {
    return (
      <div className="flex flex-wrap gap-4 ml-5 mt-[86px]">
        {[...Array(6)].map((_, idx) => (
          <div
            key={idx}
            className="w-[155px] h-[220px] bg-gray-100 animate-pulse rounded-xl"
          />
        ))}
      </div>
    );
  }

  // Heç bir məhsul tapılmadısa
  if (filteredProducts.length === 0) {
    return (
      <div className="flex justify-center items-center py-[65px]">
        <NonProductsCard />
      </div>
    );
  }

  return (
    <div className="flex ml-5 flex-wrap gap-[20px] mt-[86px]">
      {filteredProducts.map((product) => {
        const basketItem = items.find((i) => i.product.id === product.id);
        const quantity = basketItem?.quantity ?? 0;

        return (
          <div
            key={product.id}
            onClick={() => onSelect(product.id)}
            className="bg-white text-white rounded-xl shadow-md hover:shadow-lg transition duration-300 flex flex-col items-center text-center p-4 w-[170px] cursor-pointer relative"
          >
            <div className="relative w-20 h-20 mb-3">
              {product.img_url?.trim() ? (
                <Image
                  src={product.img_url}
                  alt={product.title}
                  fill
                  unoptimized
                  className="object-contain rounded-full border border-gray-200"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-full border border-gray-200">
                  <Image
                    src="/nonProduct.svg"
                    alt="No Image"
                    width={30}
                    height={30}
                    className="opacity-50"
                  />
                </div>
              )}
            </div>

            <p className="font-semibold text-gray-900 text-[16px] line-clamp-2">
              {product.title}
            </p>
            <p className="text-black text-s mt-1">{product.price} AZN</p>

            {quantity === 0 ? (
              <button
                onClick={(e) => handleAdd(e, product.id)}
                className="!mt-3 bg-[#76CB4F] hover:bg-green-600 text-white px-3 py-2 rounded-lg flex items-center justify-center text-sm font-medium w-full"
              >
                Səbətə əlavə et
              </button>
            ) : (
              <div className="flex items-center gap-2 mt-3">
                <button
                  onClick={(e) => handleRemove(e, product.id)}
                  className="bg-[#F19999] text-white rounded-full px-3 py-1 text-sm"
                >
                  -
                </button>
                <div className="flex items-center bg-[#76CB4F] text-white px-2 py-1 rounded-full text-sm font-semibold gap-2">
                  <span>{quantity} kq</span>
                  <button
                    onClick={(e) => handleAdd(e, product.id)}
                    className="text-white"
                  >
                    +
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
