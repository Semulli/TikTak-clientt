"use client";
import React, { useEffect } from "react";
// import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Product {
  id: number;
  title: string;
  price: number;
  img_url: string;
  category: {
    id: number;
    name: string;
  };
}


interface SearchResultProps {
  products: Product[];
  query: string;
}

const SearchResult: React.FC<SearchResultProps> = ({ products, query }) => {
  const router = useRouter();

  useEffect(() => {
    if (products.length === 0) {
      router.push("/404");
    }
  }, [products, router]);

  return (
    <div className="p-4 bg-white rounded-xl shadow-lg max-w-2xl mx-auto">
      {products.map((product) => (
        <Link
          href={`/products?categoryName=${encodeURIComponent(
            product.category.name
          )}&categoryId=${product.category.id}`}
          key={product.id}
          className="flex items-center gap-4 border-b border-gray-100 py-4 hover:bg-gray-50 transition-all"
        >
          <img
            src={product.img_url || "/nonProduct.svg"}
            alt={product.title}
            width={80}
            height={80}
            className="rounded-md object-cover"
          />
          <div>
            <div className="text-md font-semibold text-gray-800">
              {product.title}
            </div>
            <div className="text-sm text-gray-500">{product.price} AZN</div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default SearchResult;
