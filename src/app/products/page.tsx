"use client";

import React, { useState, Suspense } from "react";
import "antd/dist/reset.css";
import { IProducts } from "@/interface";
import ProductDetailCard from "@/components/common/productDetail";
import ProductsCards from "@/components/common/productCards";
import { getProductsById } from "@/services/fetchDatas";
import { useSearchParams } from "next/navigation";

function ProductsPageContent() {
  const [selectedProduct, setSelectedProduct] = useState<IProducts | null>(null);

  const searchParams = useSearchParams();
  const categoryName = searchParams.get("categoryName");

  const handleSelect = async (id: number) => {
    try {
      const data = await getProductsById(id);
      setSelectedProduct(data);
    } catch (err) {
      console.error("Error fetching product detail:", err);
    }
  };

  return (
    <div>
      {selectedProduct ? (
        <ProductDetailCard
          product={selectedProduct}
          onBack={() => setSelectedProduct(null)}
        />
      ) : (
        <Suspense fallback={<div className="py-10 text-center">Məhsullar yüklənir...</div>}>
          <ProductsCards onSelect={handleSelect} />
        </Suspense>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="py-10 text-center">Yüklənir...</div>}>
      <ProductsPageContent />
    </Suspense>
  );
}
