"use client";
import React, { useEffect, useState } from "react";
import { FiHeart } from "react-icons/fi";
import { useRouter, usePathname } from "next/navigation";
import { ROUTER } from "@/constant/router";
import { useBasket } from "@/stores/basketStore";
import { useFavoriteStore } from "@/stores/favoriteStore";
import { getProducts } from "@/services/fetchDatas";
import SearchResult from "../common/searchResult";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // default false
  const { push } = useRouter();
  const pathname = usePathname();
  const { items } = useBasket();
  const { favorites } = useFavoriteStore();
  const isHome = pathname === "/";
  const basketCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const favoriteCount = favorites.length;

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      if (searchQuery.trim() === "") {
        setSearchResults([]);
        return;
      }
      const products = await getProducts(searchQuery);
      setSearchResults(products || []);
    };

    const timeout = setTimeout(fetchData, 500); // debounce
    return () => clearTimeout(timeout);
  }, [searchQuery]);

  useEffect(() => {
    const token = typeof window !== "undefined" && localStorage.getItem("access_token");
    setIsLoggedIn(!!token); 
  }, []);

  const handleLoginClick = () => {
    push("/login");
  };

  return (
    <nav className="w-full bg-white p-4">
      <div className="flex items-center justify-between">
        {/* Sol: Logo və ünvan */}
        <div className="flex items-center gap-6">
          <span
            className="text-3xl font-extrabold tracking-tight text-[#23263B] cursor-pointer"
            onClick={() => push(ROUTER.HOME)}
          >
            TIK TAK
          </span>
          <div className="bg-[#F7F7FB] rounded-lg px-4 py-2 flex flex-col text-xs leading-tight">
            <span className="font-semibold text-[#23263B]">Unvan</span>
            <span className="text-[#7D8592] max-w-[180px] truncate">
              55 Zərifə Əliyeva, Bakı, Azərbaycan
            </span>
          </div>
        </div>

        {/* Orta: Axtarış */}
        {!isHome && (
          <div className="relative flex-1 flex justify-center">
            <input
              type="text"
              placeholder="Axtarış"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-[400px] px-4 py-2 rounded-lg border border-[#E5E7EB] bg-[#F7F7FB] focus:outline-none focus:ring-2 focus:ring-green-200 text-sm"
            />
            {searchQuery && (
              <div className="absolute top-full mt-2 z-50 w-[500px]">
                <SearchResult products={searchResults} query={searchQuery} />
              </div>
            )}
          </div>
        )}

        {/* Sağ hissə */}
        <div className="flex items-center gap-8 text-[#23263B] text-[15px] font-medium">
          {isLoggedIn ? (
            <>
              <button className="flex items-center gap-2 cursor-pointer">
                <img
                  src="/person.svg"
                  alt="Hesabım"
                  width={20}
                  height={20}
                  onClick={() => push(ROUTER.ACCOUNT)}
                />
                Hesabım
              </button>
              <button
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => push(ROUTER.FAVORITES)}
              >
                <div className="relative">
                  <FiHeart className="w-6 h-6" />
                  {favoriteCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-[#92D871] min-w-[18px] h-[18px] text-white text-[10px] px-1.5 py-0.5 flex items-center justify-center rounded-full leading-none">
                      {favoriteCount}
                    </span>
                  )}
                </div>
                Siyahılarım
              </button>
              <button
                className="relative flex items-center gap-2 cursor-pointer"
                onClick={() => push("/basket")}
              >
                <div className="relative">
                  <img
                    src="/basket.png"
                    alt="Səbətim"
                    width={20}
                    height={20}
                    className="object-contain"
                  />
                  {basketCount > 0 && (
                    <span className="absolute -top-3 -right-2 bg-[#92D871] min-w-[18px] h-[18px] text-white text-[10px] px-1.5 py-0.5 flex items-center justify-center rounded-full leading-none">
                      {basketCount}
                    </span>
                  )}
                </div>
                Səbətim
              </button>
            </>
          ) : (
            <button
              onClick={handleLoginClick}
              className="bg-[#92D871] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:brightness-110"
            >
              Daxil ol
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
